import LOCATION_URL from "@/constants/location-url";
import { useState } from "react";

type LocationState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; city: string }
  | { status: "denied" }
  | { status: "error"; message: string };

const LOCATION_API = LOCATION_URL;

export function useLocation() {
  const [state, setState] = useState<LocationState>(() => {
    if (typeof window === "undefined") {
      return { status: "idle" };
    }

    const savedCity = localStorage.getItem("city");
    return savedCity
      ? { status: "success", city: savedCity }
      : { status: "idle" };
  });

  const detectLocation = () => {
    if (!navigator.geolocation) {
      setState({ status: "error", message: "Geolocation not supported" });
      return;
    }

    setState({ status: "loading" });

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;

          const res = await fetch(
            `${LOCATION_API}/reverse?format=json&lat=${latitude}&lon=${longitude}`,
            {
              headers: {
                Accept: "application/json",
                "User-Agent": "OnlyCar/1.0 (contact@onlycar.in)",
              },
            }
          );
          
          if (!res.ok) {
            throw new Error("Location API failed");
          }
          
          const data = await res.json();
          

          const city =
            data.address.city ||
            data.address.town ||
            data.address.village ||
            "Unknown location";

          localStorage.setItem("city", city);

          setState({ status: "success", city });
        } catch {
          setState({ status: "error", message: "Failed to fetch location" });
        }
      },
      (error) => {
        if (error.code === error.PERMISSION_DENIED) {
          setState({ status: "denied" });
        } else {
          setState({ status: "error", message: error.message });
        }
      }
    );
  };

  return { state, detectLocation };
}
