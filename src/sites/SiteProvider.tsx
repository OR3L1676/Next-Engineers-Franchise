import type { ReactNode } from "react";
import type { Site } from "./site";
import { SiteContext } from "./site-context";

type Props = { site: Site; children: ReactNode };

const SiteProvider = ({ site, children }: Props) => (
  <SiteContext.Provider value={site}>{children}</SiteContext.Provider>
);

export default SiteProvider;
