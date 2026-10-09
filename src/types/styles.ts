import type { Breakpoint, CSSProperties } from "@mui/material";

// A value, or a per-breakpoint map of values (MUI sx responsive syntax)
export type Responsive<T> = T | Partial<Record<Breakpoint, T>>;

// Every MUI CSS property, each one accepting a responsive value
export type ResponsiveCSS = {
  [K in keyof CSSProperties]?: Responsive<CSSProperties[K]>;
};
