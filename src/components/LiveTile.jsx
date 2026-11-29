import { useEffect, useState } from "react";
import { useGeolocation } from "../hooks/useGeolocation";

const pad = (n) => String(n).padStart(2, "0");

function LiveTile() {
  const [now, setNow] = useState(new Date());
  const { lat, lon, error } = useGeolocation();

  useEffect(() => {
    const timerId = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timerId);
  }, []);

  const weekday = now.toLocaleDateString("en-GB", { weekday: "long" });
  const fullDate = now.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="card h-100 border ">
      <div className="card-body p-4 d-flex flex-column">
        <div className="text-body-secondary">
          <i className="bi bi-clock me-1"></i>Live
        </div>

        
        <div className="flex-grow-1 d-flex flex-column justify-content-center align-items-center text-center">
          <div
            className="fw-normal"
            style={{ fontSize: "clamp(3.5rem, 9vw, 6.5rem)" }}
          >
            {pad(now.getHours())}:{pad(now.getMinutes())}
            <span
              className="fw-normal text-body-secondary ms-2"
              style={{ fontSize: "0.5em" }}
            >
              {pad(now.getSeconds())}
            </span>
          </div>
          <div className="fs-5 mt-2 text-body-secondary">
            {weekday}, {fullDate}
          </div>

          {error ? (
            <div className="mt-2 text-danger">
              <i className="bi bi-geo-alt me-1"></i>Location unavailable
            </div>
          ) : lat !== null && lon !== null ? (
            <div className="mt-2">
              <i className="bi bi-geo-alt me-1"></i>
              <b>Lat</b> {lat.toFixed(4)}
              <span className="mx-2">&middot;</span>
              <b>Lon</b> {lon.toFixed(4)}
            </div>
          ) : (
            <div className="mt-2 text-body-secondary">
              <i className="bi bi-geo-alt me-1"></i>Fetching location...
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default LiveTile;
