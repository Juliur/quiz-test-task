"use client";

import { IP_LOCATE_URL, USER_COUNTRY } from "@/constants";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";

export const useUserLocation = () => {
  const [userCountry, setUserCountry] = useLocalStorage(USER_COUNTRY, "");
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const {
    data: country,
    status,
    isFetching,
  } = useQuery({
    queryKey: ["user-country"],
    queryFn: async () => {
      const res = await fetch(IP_LOCATE_URL);
      const data = await res.json();
      return data.country;
    },
    enabled: mounted && !userCountry,
    staleTime: Infinity,
    retry: false,
  });

  const ready = mounted && (!!userCountry || status === "success");

  useEffect(() => {
    if (status === "success" && country) {
      setUserCountry(country);
    }
  }, [status, country, setUserCountry]);

  return {
    userCountry: ready ? userCountry : "",
    ready,
  };
};
