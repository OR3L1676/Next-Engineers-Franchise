import { queryOptions } from "@tanstack/react-query";
import { queryClient } from "../api/query-client";
import {
  fetchCountrySite,
  fetchFranchiseSite,
  fetchGlobalSite,
  type CountryDto,
  type CountrySiteDto,
  type FranchiseDto,
  type FranchiseSiteDto,
  type FranchiseSummaryDto,
  type GlobalSiteDto,
  type LocationDto,
  type OfferingDto,
  type SiteVariables,
} from "../api/sites";
import snapshotJson from "../generated/sites-snapshot.json";

export type SiteLevel = "global" | "country" | "franchise";

export type SiteParams = { country?: string; franchise?: string };

// One shape for all three levels, so components don't care which one they're on
export type Site = {
  level: SiteLevel;
  // URL prefix of this site: "", "/ro" or "/ro/brasov"
  basePath: string;
  defaultLanguage: string;
  languages: string[];
  variables: Record<string, SiteVariables>;
  country: CountryDto | null;
  franchise: FranchiseDto | null;
  // Directory shown on the home page: countries (global) or cities (country)
  countries: GlobalSiteDto["countries"];
  franchises: FranchiseSummaryDto[];
  locations: LocationDto[];
  programs: OfferingDto[];
  workshops: OfferingDto[];
};

// The global site isn't stored in the DB; its settings live here
export const GLOBAL_SITE_SETTINGS = {
  defaultLanguage: "en",
  languages: ["en", "ro"],
};

const GLOBAL_VARIABLES: SiteVariables = {
  city: "",
  areas: "",
  franchiseName: "Next Engineers",
  country: "",
  email: "info@nextengineers.com",
  phone: "",
};

const emptySite = {
  country: null,
  franchise: null,
  countries: [],
  franchises: [],
  locations: [],
  programs: [],
  workshops: [],
};

const fromGlobal = (dto: GlobalSiteDto): Site => ({
  ...emptySite,
  level: "global",
  basePath: "",
  ...GLOBAL_SITE_SETTINGS,
  variables: Object.fromEntries(
    GLOBAL_SITE_SETTINGS.languages.map((lang) => [lang, GLOBAL_VARIABLES]),
  ),
  countries: dto.countries,
});

const fromCountry = (dto: CountrySiteDto): Site => ({
  ...emptySite,
  level: "country",
  basePath: `/${dto.country.code}`,
  defaultLanguage: dto.country.defaultLanguage,
  languages: dto.country.languages,
  variables: dto.variables,
  country: dto.country,
  franchises: dto.franchises,
});

const fromFranchise = (dto: FranchiseSiteDto): Site => ({
  ...emptySite,
  level: "franchise",
  basePath: `/${dto.country.code}/${dto.franchise.slug}`,
  defaultLanguage: dto.franchise.defaultLanguage,
  languages: dto.franchise.languages,
  variables: dto.variables,
  country: dto.country,
  franchise: dto.franchise,
  locations: dto.locations,
  programs: dto.programs,
  workshops: dto.workshops,
});

const normalizeParams = ({ country, franchise }: SiteParams) => ({
  country: country?.toLowerCase(),
  franchise: franchise?.toLowerCase(),
});

const fetchSite = async (params: SiteParams): Promise<Site> => {
  const { country, franchise } = normalizeParams(params);
  if (country && franchise) {
    return fromFranchise(await fetchFranchiseSite(country, franchise));
  }
  if (country) return fromCountry(await fetchCountrySite(country));
  return fromGlobal(await fetchGlobalSite());
};

export const siteQueryOptions = (params: SiteParams) => {
  const { country, franchise } = normalizeParams(params);
  return queryOptions({
    queryKey: ["site", country ?? null, franchise ?? null],
    queryFn: () => fetchSite(params),
    staleTime: 5 * 60 * 1000,
  });
};

// Build-time copy of the API (scripts/snapshot-sites.mjs). The backend sleeps on
// Render's free plan, so pages render from this instantly while fresh data loads.
type SitesSnapshot = {
  generatedAt: string | null;
  global: GlobalSiteDto | null;
  countries: Record<string, CountrySiteDto>;
  franchises: Record<string, FranchiseSiteDto>;
};

const snapshot = snapshotJson as unknown as SitesSnapshot;

const snapshotSite = (params: SiteParams): Site | undefined => {
  const { country, franchise } = normalizeParams(params);
  if (country && franchise) {
    const dto = snapshot.franchises[`${country}/${franchise}`];
    return dto && fromFranchise(dto);
  }
  if (country) {
    const dto = snapshot.countries[country];
    return dto && fromCountry(dto);
  }
  return snapshot.global ? fromGlobal(snapshot.global) : undefined;
};

// Cached data → snapshot (both refreshed in the background) → wait for the API
export const loadSite = async (params: SiteParams): Promise<Site> => {
  const options = siteQueryOptions(params);

  const cached = queryClient.getQueryData(options.queryKey);
  if (cached) {
    void queryClient.prefetchQuery(options);
    return cached;
  }

  const fromSnapshot = snapshotSite(params);
  if (fromSnapshot) {
    // updatedAt 0 marks it stale, so the prefetch below fetches fresh data
    queryClient.setQueryData(options.queryKey, fromSnapshot, { updatedAt: 0 });
    void queryClient.prefetchQuery(options);
    return fromSnapshot;
  }

  return queryClient.fetchQuery(options);
};
