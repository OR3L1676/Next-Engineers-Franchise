import { useQuery } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { useEffect } from "react";
import {
  data,
  isRouteErrorResponse,
  useLoaderData,
  useParams,
  useRouteError,
  type ClientLoaderFunctionArgs,
  type ShouldRevalidateFunctionArgs,
} from "react-router";
import Layout from "../layout/layout";
import NotFound from "../components/NotFound";
import { PopupProvider } from "../hooks/usePopup";
import { setSiteLanguage, setSiteVariables } from "../i18n/i18n";
import { pickLanguage, saveLanguage } from "../sites/language";
import { loadSite, siteQueryOptions } from "../sites/site";
import SiteProvider from "../sites/SiteProvider";

// One module for all three levels (see routes.ts): the params decide which site
// this is. Loads the site, then applies its language and {{city}} variables
// before the page renders.
export async function clientLoader({
  params,
  request,
}: ClientLoaderFunctionArgs) {
  const url = new URL(request.url);

  try {
    const site = await loadSite(params);
    const language = pickLanguage(url, site);
    // A link's ?lang=… becomes the visitor's choice, so it survives navigation
    // (page links don't carry the query string)
    if (url.searchParams.get("lang") === language) saveLanguage(language);

    setSiteVariables(site.variables, site.defaultLanguage);
    await setSiteLanguage(language);
    return site;
  } catch (error) {
    // The error page is translated too
    await setSiteLanguage(pickLanguage(url));
    if (isAxiosError(error) && error.response?.status === 404) {
      throw data(null, { status: 404 });
    }
    throw error;
  }
}

// Reload only when the site or the requested language changes
export function shouldRevalidate({
  currentParams,
  nextParams,
  currentUrl,
  nextUrl,
}: ShouldRevalidateFunctionArgs) {
  return (
    currentParams.country !== nextParams.country ||
    currentParams.franchise !== nextParams.franchise ||
    currentUrl.searchParams.get("lang") !== nextUrl.searchParams.get("lang")
  );
}

export default function SiteRoute() {
  const loaderData = useLoaderData<typeof clientLoader>();
  const params = useParams();
  // Starts from the loader's data (fresh, or cached from an earlier visit) and
  // picks up newer API data when it arrives
  const { data: site } = useQuery({
    ...siteQueryOptions(params),
    initialData: loaderData,
  });

  useEffect(() => {
    setSiteVariables(site.variables, site.defaultLanguage);
  }, [site]);

  return (
    <SiteProvider site={site}>
      {/* Inside SiteProvider: popup content (e.g. the contact form) uses the site */}
      <PopupProvider>
        <Layout />
      </PopupProvider>
    </SiteProvider>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();
  const isNotFound = isRouteErrorResponse(error) && error.status === 404;
  return <NotFound reason={isNotFound ? "notFound" : "error"} />;
}
