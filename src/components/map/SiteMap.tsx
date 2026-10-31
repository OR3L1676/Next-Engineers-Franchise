import { Box } from "@mui/material";
import { lazy, Suspense } from "react";

export type MapPin = {
  id: string;
  lat: number;
  lng: number;
  label: string;
  sublabel?: string;
  // Link shown in the pin's popup
  href?: string;
  linkLabel?: string;
  color?: string;
  zoom?: number;
};

// Leaflet is only downloaded on pages that show a map
const MapView = lazy(() => import("./MapView"));

type Props = { pins: MapPin[]; height?: number | string };

// Nothing is rendered without pins (e.g. no location has coordinates yet)
const SiteMap = ({ pins, height = 420 }: Props) => {
  if (pins.length === 0) return null;
  return (
    <Suspense fallback={<Box sx={{ height, bgcolor: "grey.100", borderRadius: 3 }} />}>
      <MapView pins={pins} height={height} />
    </Suspense>
  );
};

export default SiteMap;
