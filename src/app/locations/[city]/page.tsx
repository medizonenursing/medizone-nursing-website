import { notFound } from "next/navigation";
import type { Metadata } from "next";
import LocationCityView from "@/components/locations/LocationCityView";
import {
  cityJsonLd,
  fetchPublicLocation,
  fetchPublicLocations,
} from "@/lib/api";

export const revalidate = 300;

type Props = { params: Promise<{ city: string }> };

export async function generateStaticParams() {
  const locations = await fetchPublicLocations();
  return locations.map((l) => ({ city: l.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city } = await params;
  const location = await fetchPublicLocation(city);
  if (!location) return { title: "Location not found" };
  const title =
    location.metaTitle ||
    `Nursing Care Services in ${location.name} | Medizone Nursing Services`;
  const description =
    location.metaDescription ||
    `Professional nursing care services in ${location.name}, ${location.state}. 24/7 home healthcare with certified nurses. Call ${location.phone}.`;
  const url = `https://medizonenursingservices.com/locations/${location.slug}`;
  const geo = location.primaryBranch;
  return {
    title,
    description,
    keywords:
      location.keywords ||
      `nursing care ${location.name}, home healthcare ${location.name}, patient care ${location.name}`,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      images: location.imageUrl ? [location.imageUrl] : undefined,
    },
    other: {
      "geo.placename": location.name,
      "geo.region": location.state,
      ...(geo?.latitude && geo?.longitude
        ? { "geo.position": `${geo.latitude};${geo.longitude}` }
        : {}),
    },
  };
}

export default async function CityLocationPage({ params }: Props) {
  const { city } = await params;
  const location = await fetchPublicLocation(city);
  if (!location) notFound();
  return <LocationCityView location={location} jsonLd={cityJsonLd(location)} />;
}
