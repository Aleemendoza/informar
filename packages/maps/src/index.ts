export type MapLayer =
  | "alerts"
  | "articles"
  | "public_works"
  | "route_incidents"
  | "events"
  | "tourism"
  | "services";

export const defaultMapLayers: MapLayer[] = [
  "alerts",
  "articles",
  "public_works",
  "route_incidents",
  "events"
];

