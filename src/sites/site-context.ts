import { createContext } from "react";
import type { Site } from "./site";

export const SiteContext = createContext<Site | null>(null);
