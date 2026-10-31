// Saves a copy of the backend's /api/sites data into the build
// (src/generated/sites-snapshot.json). The backend sleeps on Render's free plan,
// so pages render from this copy instantly and refresh from the API afterwards.
// Runs before every build (npm run build); if the backend can't be reached, the
// existing (committed) snapshot is kept and the build continues.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { loadEnv } from "vite";

const OUTPUT = new URL("../src/generated/sites-snapshot.json", import.meta.url);
// A sleeping free-plan service can take close to a minute to wake up
const TIMEOUT_MS = 90_000;

// Same backend choice as src/api/api-client.ts; process env vars (e.g. on
// Render) take priority over .env
const env = loadEnv("production", process.cwd(), "VITE_");
const backend = (
  env.VITE_MODE === "DEV" ? env.VITE_DEV_BACKEND_URL : env.VITE_PROD_BACKEND_URL
)?.replace(/\/+$/, "");

const getJson = async (path) => {
  const response = await fetch(`${backend}/${path}`, {
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`GET ${path} → HTTP ${response.status}`);
  // Example content (the /ro/demo franchise, rows flagged isExample) is for
  // local development only; it must never be committed or bundled
  if (response.headers.get("x-example-data") === "shown") {
    throw new Error("the backend is showing example data (SHOW_EXAMPLE_DATA=true)");
  }
  return response.json();
};

const keepExisting = async (reason) => {
  console.warn(
    `[snapshot:sites] Could not refresh the snapshot (${reason}). ` +
      "Keeping the existing src/generated/sites-snapshot.json.",
  );
  try {
    await readFile(OUTPUT);
  } catch {
    // No snapshot at all yet: write an empty one so the build still works
    await mkdir(new URL(".", OUTPUT), { recursive: true });
    await writeFile(
      OUTPUT,
      JSON.stringify(
        { generatedAt: null, global: null, countries: {}, franchises: {} },
        null,
        2,
      ) + "\n",
    );
  }
};

if (!backend) {
  await keepExisting("no backend URL in VITE_*_BACKEND_URL");
} else {
  try {
    console.log(`[snapshot:sites] Fetching sites from ${backend} …`);
    const global = await getJson("sites");
    const countries = {};
    const franchises = {};

    for (const country of global.countries) {
      countries[country.code] = await getJson(`sites/${country.code}`);
      for (const franchise of country.franchises) {
        franchises[`${country.code}/${franchise.slug}`] = await getJson(
          `sites/${country.code}/${franchise.slug}`,
        );
      }
    }

    const snapshot = {
      generatedAt: new Date().toISOString(),
      global,
      countries,
      franchises,
    };
    await mkdir(new URL(".", OUTPUT), { recursive: true });
    await writeFile(OUTPUT, JSON.stringify(snapshot, null, 2) + "\n");
    console.log(
      `[snapshot:sites] Saved ${Object.keys(countries).length} countries, ` +
        `${Object.keys(franchises).length} franchises.`,
    );
  } catch (error) {
    await keepExisting(error instanceof Error ? error.message : String(error));
  }
}
