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
  latitude: number | null;
  longitude: number | null;
};

export type CountryDto = CountrySummaryDto & {
  contactEmail: string | null;
  phone: string | null;
  socials: SocialLinks;
  heroVideoUrl: string | null;
  heroImageUrl: string | null;
};

// A city as listed on the global/country sites (map pins, city cards)
export type FranchiseSummaryDto = {
  slug: string;
  city: LocalizedText;
  areas: LocalizedList;
  latitude: number | null;
  longitude: number | null;
  // Item keys of the programs/workshops offered there
  programs: string[];
  workshops: string[];
  isExample: boolean;
};

export type FranchiseDto = FranchiseSummaryDto & {
  defaultLanguage: string;
  languages: string[];
  contactEmail: string | null;
  phone: string | null;
  whatsapp: string | null;
  calendlyUrl: string | null;
  address: string | null;
  socials: SocialLinks;
  heroVideoUrl: string | null;
  heroImageUrl: string | null;
};

export type LocationDto = {
  id: number;
  name: LocalizedText;
  kind: "own_center" | "school" | "kindergarten" | "community_center" | "other";
  address: string;
  latitude: number | null;
  longitude: number | null;
};

export type OfferingGroupDto = {
  id: number;
  locationId: number | null;
  ageRange: string | null;
  schedule: LocalizedText | null;
};

export type OfferingDto = {
  itemKey: string;
  registrationOpen: boolean;
  groups: OfferingGroupDto[];
};

export type TeamMemberDto = {
  id: number;
  name: string;
  role: LocalizedText;
  bio: LocalizedText;
  photoUrl: string | null;
  isLead: boolean;
  isExample: boolean;
};

export type EventDto = {
  id: number;
  kind: "camp" | "open_day" | "workshop" | "other";
  title: LocalizedText;
  description: LocalizedText;
  startsAt: string;
  endsAt: string | null;
  locationId: number | null;
  address: string | null;
  imageUrl: string | null;
  itemKey: string | null;
  isExample: boolean;
};

export type TestimonialDto = {
  id: number;
  authorName: string;
  authorDetail: LocalizedText;
  quote: LocalizedText;
  photoUrl: string | null;
  rating: number | null;
  isExample: boolean;
};

export type GalleryItemDto = {
  id: number;
  imageUrl: string;
  caption: LocalizedText;
  isExample: boolean;
};

export type PartnerDto = {
  id: number;
  name: string;
  kind: "school" | "kindergarten" | "municipality" | "company" | "other";
  logoUrl: string | null;
  websiteUrl: string | null;
  isExample: boolean;
};

export type StatDto = {
  id: number;
  value: string;
  label: LocalizedText;
  isExample: boolean;
};

// Site-specific content of a country or franchise; empty lists = hidden sections
export type SiteSectionsDto = {
  // 'story', 'institutions'
  texts: Record<string, LocalizedText>;
  stats: StatDto[];
  team: TeamMemberDto[];
  events: EventDto[];
  testimonials: TestimonialDto[];
  gallery: GalleryItemDto[];
  partners: PartnerDto[];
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
  sections: SiteSectionsDto;
  variables: Record<string, SiteVariables>;
};

export type FranchiseSiteDto = {
  level: "franchise";
  country: CountryDto;
  franchise: FranchiseDto;
  locations: LocationDto[];
  programs: OfferingDto[];
  workshops: OfferingDto[];
  sections: SiteSectionsDto;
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
