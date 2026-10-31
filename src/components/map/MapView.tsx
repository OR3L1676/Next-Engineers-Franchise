import { useTheme } from "@mui/material";
import "leaflet/dist/leaflet.css";
import { CircleMarker, MapContainer, Popup, TileLayer, useMap } from "react-leaflet";
import { Link } from "react-router";
import { useEffect } from "react";
import type { MapPin } from "./SiteMap";

// Zooms to show every pin (one pin: a city-level zoom around it)
const FitToPins = ({ pins }: { pins: MapPin[] }) => {
  const map = useMap();
  useEffect(() => {
    if (pins.length === 1) {
      map.setView([pins[0].lat, pins[0].lng], pins[0].zoom ?? 12);
    } else {
      map.fitBounds(
        pins.map((pin) => [pin.lat, pin.lng] as [number, number]),
        { padding: [40, 40], maxZoom: 12 },
      );
    }
  }, [map, pins]);
  return null;
};

type Props = { pins: MapPin[]; height: number | string };

// Leaflet + OpenStreetMap: free, no API key. Loaded lazily by SiteMap.
const MapView = ({ pins, height }: Props) => {
  const theme = useTheme();

  return (
    <MapContainer
      center={[pins[0].lat, pins[0].lng]}
      zoom={6}
      scrollWheelZoom={false}
      style={{ height, width: "100%", borderRadius: 12, zIndex: 0 }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <FitToPins pins={pins} />
      {pins.map((pin) => (
        <CircleMarker
          key={pin.id}
          center={[pin.lat, pin.lng]}
          radius={11}
          pathOptions={{
            color: "#fff",
            weight: 3,
            fillColor: pin.color ?? theme.palette.nextColors.green,
            fillOpacity: 1,
          }}
        >
          <Popup>
            <strong>{pin.label}</strong>
            {pin.sublabel && (
              <>
                <br />
                {pin.sublabel}
              </>
            )}
            {pin.href && (
              <>
                <br />
                <Link to={pin.href}>{pin.linkLabel ?? "→"}</Link>
              </>
            )}
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  );
};

export default MapView;
