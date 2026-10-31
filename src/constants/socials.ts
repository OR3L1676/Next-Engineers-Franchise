import type { IconType } from "react-icons";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaTiktok,
  FaYoutube,
} from "react-icons/fa";
import type { SocialLinks, SocialName } from "../api/sites";

const SOCIAL_ICONS: Record<SocialName, IconType> = {
  facebook: FaFacebook,
  instagram: FaInstagram,
  linkedin: FaLinkedin,
  youtube: FaYoutube,
  tiktok: FaTiktok,
};

// Next Engineers' own pages; used when a site has no links of its own
export const GLOBAL_SOCIAL_LINKS: SocialLinks = {
  facebook: "https://www.facebook.com/Next.Engineers.group/",
  instagram: "https://www.instagram.com/next_engineers_group/",
  linkedin: "https://www.linkedin.com/in/nextengineersltd/",
  youtube: "https://www.youtube.com/@next_engineers",
  tiktok: "https://www.tiktok.com/@next_engineers",
};

// Icon + link pairs in a fixed order, skipping networks without a link
export const toSocialItems = (links: SocialLinks) =>
  (Object.keys(SOCIAL_ICONS) as SocialName[])
    .filter((name) => links[name])
    .map((name) => ({ href: links[name] as string, Icon: SOCIAL_ICONS[name] }));
