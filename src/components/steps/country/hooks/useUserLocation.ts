"use client";

import { IP_LOCATE_URL, USER_COUNTRY } from "@/constants";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";

export const useUserLocation = () => {
  const [userCountry, setUserCountry] = useLocalStorage(USER_COUNTRY, "");

  const { data: country, status } = useQuery({
    queryKey: ["user-country"],
    queryFn: async () => {
      const res = await fetch(IP_LOCATE_URL);
      const data = await res.json();
      return data.country;
    },
    enabled: !userCountry,
    staleTime: Infinity,
    retry: false,
  });

  useEffect(() => {
    if (status === "success" && country) {
      setUserCountry(country);
    }
  }, [status, country, setUserCountry]);

  return {
    userCountry,
  };
};
