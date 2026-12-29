/**
 * Base URL for the public Medizone API (gallery, blogs, equipment, locations).
 * Set NEXT_PUBLIC_API_BASE_URL in .env to override (e.g. for staging).
 */
import { locationsData } from "@/data/locations";
export const API_BASE_URL =
  typeof process !== "undefined" &&
  process.env.NEXT_PUBLIC_API_BASE_URL?.trim()
    ? process.env.NEXT_PUBLIC_API_BASE_URL.replace(/\/$/, "")
    : "https://apis.medizonenursingservices.com";

export function apiUrl(path: string): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${API_BASE_URL}${p}`;
}

/** Payload for public inquiry submit (website forms → admin panel) */
export interface SubmitInquiryPayload {
  name: string;
  email: string;
  phoneNumber: string;
  /** Shown in CRM leads (website contact / city pages / welcome modal). */
  city?: string;
  message?: string;
  source?: string;
  serviceInterest?: string;
  preferredContactTime?: string;
}

/** Submit inquiry from website forms. Same data appears in admin panel. */
export async function submitInquiry(
  payload: SubmitInquiryPayload
): Promise<{ success: boolean; message: string }> {
  try {
    const res = await fetch(apiUrl("api/public/inquiry"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return {
        success: false,
        message: (data?.message as string) || `Request failed (${res.status})`,
      };
    }
    return {
      success: data?.success !== false,
      message: (data?.message as string) || "Submitted successfully",
    };
  } catch (e) {
    return {
      success: false,
      message: e instanceof Error ? e.message : "Network error",
    };
  }
}

export interface PublicBranch {
  id: number;
  slug: string;
  name: string;
  address: string;
  streetAddress?: string;
  locality?: string;
  postalCode?: string;
  areaServed?: string;
  phone?: string;
  email?: string;
  hours?: string;
  isPrimary?: boolean;
  mapEmbedUrl?: string;
  mapsUrl?: string;
  gmbUrl?: string;
  latitude?: number | null;
  longitude?: number | null;
  imageUrl?: string;
  metaTitle?: string;
  metaDescription?: string;
  citySlug?: string;
  cityName?: string;
  state?: string;
}

export interface PublicLocation {
  id: number;
  slug: string;
  name: string;
  displayName: string;
  state: string;
  description: string;
  imageUrl: string;
  phone: string;
  email: string;
  address: string;
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string;
  isMain?: boolean;
  branches: PublicBranch[];
  primaryBranch?: PublicBranch | null;
}

async function publicGet<T>(path: string): Promise<T | null> {
  try {
    const init: RequestInit & { next?: { revalidate: number } } = {
      headers: { Accept: "application/json" },
    };
    if (typeof window === "undefined") {
      init.next = { revalidate: 300 };
    }
    const res = await fetch(apiUrl(path), init);
    if (!res.ok) return null;
    const json = await res.json();
    return (json?.data ?? json) as T;
  } catch {
    return null;
  }
}

function fallbackLocations(): PublicLocation[] {
  return locationsData.map((loc, index) => {
    const branchSlug =
      loc.id === "gorakhpur"
        ? "janpriya-vihar"
        : loc.id === "lucknow"
          ? "indira-nagar"
          : `${loc.id}-office`;
    const branch: PublicBranch = {
      id: index + 1,
      slug: branchSlug,
      name: loc.structuredData.address.streetAddress,
      address: loc.address,
      streetAddress: loc.structuredData.address.streetAddress,
      locality: loc.structuredData.address.addressLocality,
      postalCode: loc.structuredData.address.postalCode,
      areaServed: loc.name,
      phone: loc.phone,
      email: loc.email,
      hours: "24/7 Available",
      isPrimary: true,
      mapEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(loc.address)}&output=embed`,
      mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(loc.address)}`,
      citySlug: loc.id,
      cityName: loc.name,
      state: loc.state,
    };
    return {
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
      branches: [branch],
      primaryBranch: branch,
    };
  });
}

export async function fetchPublicLocations(): Promise<PublicLocation[]> {
  const data = await publicGet<{ locations: PublicLocation[] }>(
    "api/public/locations"
  );
  if (data?.locations?.length) return data.locations;
  return fallbackLocations();
}

export async function fetchPublicLocation(
  slug: string
): Promise<PublicLocation | null> {
  const data = await publicGet<PublicLocation>(
    `api/public/locations/${encodeURIComponent(slug)}`
  );
  if (data?.slug) return data;
  return fallbackLocations().find((l) => l.slug === slug) || null;
}

export async function fetchPublicBranch(
  citySlug: string,
  branchSlug: string
): Promise<{ location: PublicLocation; branch: PublicBranch } | null> {
  const data = await publicGet<{
    location: PublicLocation;
    branch: PublicBranch;
  }>(
    `api/public/locations/${encodeURIComponent(citySlug)}/${encodeURIComponent(branchSlug)}`
  );
  if (data?.location && data?.branch) return data;
  const location = fallbackLocations().find((l) => l.slug === citySlug);
  const branch = location?.branches.find((b) => b.slug === branchSlug);
  if (location && branch) return { location, branch };
  return null;
}

export function cityJsonLd(location: PublicLocation) {
  const branches = location.branches || [];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalBusiness",
        "@id": `https://medizonenursingservices.com/locations/${location.slug}#business`,
        name: `Medizone Nursing Services - ${location.name}`,
        description: location.description,
        url: `https://medizonenursingservices.com/locations/${location.slug}`,
        telephone: location.phone,
        email: location.email,
        image: location.imageUrl,
        areaServed: { "@type": "City", name: location.name },
        department: branches.map((b) => ({
          "@type": "MedicalBusiness",
          name: `Medizone Nursing Services - ${b.name}`,
          url: `https://medizonenursingservices.com/locations/${location.slug}/${b.slug}`,
          telephone: b.phone || location.phone,
          address: {
            "@type": "PostalAddress",
            streetAddress: b.streetAddress || b.address,
            addressLocality: b.locality || location.name,
            postalCode: b.postalCode || "",
            addressRegion: location.state,
            addressCountry: "IN",
          },
        })),
      },
    ],
  };
}

export function branchJsonLd(location: PublicLocation, branch: PublicBranch) {
  const sameAs = [branch.gmbUrl, branch.mapsUrl].filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: `Medizone Nursing Services - ${branch.name}, ${location.name}`,
    description:
      branch.metaDescription ||
      `Home nursing and patient care at ${branch.address}`,
    url: `https://medizonenursingservices.com/locations/${location.slug}/${branch.slug}`,
    telephone: branch.phone || location.phone,
    email: branch.email || location.email,
    image: branch.imageUrl || location.imageUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: branch.streetAddress || branch.address,
      addressLocality: branch.locality || location.name,
      postalCode: branch.postalCode || "",
      addressRegion: location.state,
      addressCountry: "IN",
    },
    geo:
      branch.latitude && branch.longitude
        ? {
            "@type": "GeoCoordinates",
            latitude: branch.latitude,
            longitude: branch.longitude,
          }
        : undefined,
    hasMap: branch.mapsUrl || undefined,
    sameAs: sameAs.length ? sameAs : undefined,
    openingHours: branch.hours || "24/7",
  };
}
