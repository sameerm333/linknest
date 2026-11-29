import { useEffect, useState } from "react";

// Reads the browser location once on mount.
export function useGeolocation() {
  const [location, setLocation] = useState({
    lat: null,
    lon: null,
    error: null,
  });

  useEffect(() => {
    if (!("geolocation" in navigator)) {
      setLocation((prev) => ({ ...prev, error: "Geolocation not supported" }));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) =>
        setLocation({
          lat: position.coords.latitude,
          lon: position.coords.longitude,
          error: null,
        }),
      (err) => setLocation((prev) => ({ ...prev, error: err.message })),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 },
    );
  }, []);

  return location;
}
