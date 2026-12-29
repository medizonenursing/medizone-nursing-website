"use client";

import { useEffect, useState } from "react";
import { fetchPublicLocations, type PublicLocation } from "@/lib/api";
import { locationsData } from "@/data/locations";

function staticFallback(): PublicLocation[] {
  return locationsData.map((loc, index) => ({
    id: index + 1,
    slug: loc.id,
    name: loc.name,
    displayName: loc.displayName,
    state: loc.state,
    description: loc.description,
    imageUrl: loc.image,
    phone: loc.phone,
    email: loc.email,
    address: loc.address,
    isMain: loc.isMain,
    branches: [],
  }));
}

export function usePublicLocations() {
  const [locations, setLocations] = useState<PublicLocation[]>(staticFallback);

  useEffect(() => {
    let cancelled = false;
    fetchPublicLocations().then((rows) => {
      if (!cancelled && rows.length) setLocations(rows);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return locations;
}
