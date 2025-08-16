"use client";

import { IP_LOCATE_URL, USER_COUNTRY } from "@/constants";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useEffect } from "react";

export const useUserLocation = () => {
  const [userCountry, setUserCountry] = useLocalStorage(USER_COUNTRY, "");

  useEffect(() => {
    if (!userCountry) {
      fetchUserLocation();
    }
  }, []);

  const fetchUserLocation = async () => {
    try {
      const response = await fetch(IP_LOCATE_URL);
      const data = await response.json();
      const country = data["country"] as string;
      setUserCountry(country);
    } catch (err) {
      console.error("Geo fetch error:", err);
    }
  };

  return {
    userCountry,
  };
};
