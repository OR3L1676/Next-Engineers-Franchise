import apiClient from "./api-client";

// Mirrors back/src/sites/dto/site.dto.ts (there is no shared types package)

export type LocalizedText = Record<string, string>;
export type LocalizedList = Record<string, string[]>;

export type SocialName = "facebook" | "instagram" | "linkedin" | "youtube" | "tiktok";
export type SocialLinks = Partial<Record<SocialName, string>>;

export type CountrySummaryDto = {
  code: string;
  name: LocalizedText;
  defaultLanguage: string;
  languages: string[];
};

export type CountryDto = CountrySummaryDto & {
  contactEmail: string | null;
  phone: string | null;
  socials: SocialLinks;
};

export type FranchiseSummaryDto = {
  slug: string;
  city: LocalizedText;
  areas: LocalizedList;
};

export type FranchiseDto = FranchiseSummaryDto & {
  defaultLanguage: string;
  languages: string[];
  contactEmail: string | null;
  phone: string | null;
  whatsapp: string | null;
  calendlyUrl: string | null;
  address: string | null;
  latitude: number | null;
  longitude: number | null;
  socials: SocialLinks;
  heroVideoUrl: string | null;
  heroImageUrl: string | null;
  stats: { kidsTaught?: number; schools?: number; yearsActive?: number };
};

export type LocationDto = {
  id: number;
  name: LocalizedText;
  kind: "own_center" | "school" | "kindergarten" | "community_center" | "other";
  address: string;
  latitude: number | null;
  longitude: number | null;
};

export type OfferingDto = {
  itemKey: string;
  ageRange: string | null;
  schedule: LocalizedText | null;
  locationId: number | null;
  registrationOpen: boolean;
};

// Values for {{city}}-style placeholders in the locale texts
export type SiteVariables = {
  city: string;
  areas: string;
  franchiseName: string;
  country: string;
  email: string;
  phone: string;
};

export type GlobalSiteDto = {
  level: "global";
  countries: (CountrySummaryDto & { franchises: FranchiseSummaryDto[] })[];
};

export type CountrySiteDto = {
  level: "country";
  country: CountryDto;
  franchises: FranchiseSummaryDto[];
  variables: Record<string, SiteVariables>;
};

export type FranchiseSiteDto = {
  level: "franchise";
  country: CountryDto;
  franchise: FranchiseDto;
  locations: LocationDto[];
  programs: OfferingDto[];
  workshops: OfferingDto[];
  variables: Record<string, SiteVariables>;
};

export const fetchGlobalSite = async () =>
  (await apiClient.get<GlobalSiteDto>("sites")).data;

export const fetchCountrySite = async (country: string) =>
  (await apiClient.get<CountrySiteDto>(`sites/${encodeURIComponent(country)}`))
    .data;

export const fetchFranchiseSite = async (country: string, franchise: string) =>
  (
    await apiClient.get<FranchiseSiteDto>(
      `sites/${encodeURIComponent(country)}/${encodeURIComponent(franchise)}`,
    )
  ).data;
