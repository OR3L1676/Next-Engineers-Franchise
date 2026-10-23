import { redirect, type ClientLoaderFunctionArgs } from "react-router";

// The site used to live under /brasov; keep old links and bookmarks working.
// In production serve.json answers these with a 301 before the app loads.
export function clientLoader({ params, request }: ClientLoaderFunctionArgs) {
  const rest = params["*"] ? `/${params["*"]}` : "";
  const { search } = new URL(request.url);
  return redirect(`/ro/brasov${rest}${search}`);
}

export default function LegacyBrasov() {
  return null;
}
