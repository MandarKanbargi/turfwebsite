type TravelMode = "driving" | "walking" | "bicycling" | "transit";

interface Coordinates {
  lat: number;
  lng: number;
}

interface DirectionsUrlParams {
  origin?: Coordinates;
  destination?: Coordinates;
  travelMode?: TravelMode;
  waypoints?: Coordinates[];
}

function isValidCoordinate(coord: Coordinates): boolean {
  return (
    typeof coord.lat === "number" &&
    typeof coord.lng === "number" &&
    coord.lat >= -90 &&
    coord.lat <= 90 &&
    coord.lng >= -180 &&
    coord.lng <= 180
  );
}

export function generateGoogleMapsUrl({
  origin,
  destination,
  travelMode = "driving",
  waypoints = [],
}: DirectionsUrlParams): string {
  const validTravelModes: TravelMode[] = [
    "driving",
    "walking",
    "bicycling",
    "transit",
  ];
  if (!validTravelModes.includes(travelMode)) {
    throw new Error(
      `Invalid travel mode. Must be one of: ${validTravelModes.join(", ")}`
    );
  }

  if (!origin && !destination) {
    throw new Error("At least one of origin or destination must be provided");
  }

  if (origin && !isValidCoordinate(origin)) {
    throw new Error("Invalid origin coordinates");
  }

  if (destination && !isValidCoordinate(destination)) {
    throw new Error("Invalid destination coordinates");
  }

  if (waypoints.some((waypoint) => !isValidCoordinate(waypoint))) {
    throw new Error("Invalid waypoint coordinates");
  }

  const baseUrl = "https://www.google.com/maps/dir/?api=1";

  const urlParams = new URLSearchParams();

  if (origin) {
    urlParams.append("origin", `${origin.lat},${origin.lng}`);
  }

  if (destination) {
    urlParams.append("destination", `${destination.lat},${destination.lng}`);
  }

  urlParams.append("travelmode", travelMode);

  if (waypoints.length > 0) {
    const waypointsStr = waypoints.map((wp) => `${wp.lat},${wp.lng}`).join("|");
    urlParams.append("waypoints", waypointsStr);
  }

  return `${baseUrl}&${urlParams.toString()}`;
}
