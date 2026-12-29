import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import Contact from "@/components/Contact";
import BookConsultationButton from "@/components/BookConsultationButton";
import {
  branchJsonLd,
  fetchPublicBranch,
  fetchPublicLocations,
} from "@/lib/api";
import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";

export const revalidate = 300;

type Props = { params: Promise<{ city: string; branch: string }> };

export async function generateStaticParams() {
  const locations = await fetchPublicLocations();
  const params: { city: string; branch: string }[] = [];
  for (const loc of locations) {
    for (const b of loc.branches || []) {
      params.push({ city: loc.slug, branch: b.slug });
    }
  }
  return params;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city, branch: branchSlug } = await params;
  const data = await fetchPublicBranch(city, branchSlug);
  if (!data) return { title: "Branch not found" };
  const { location, branch } = data;
  const title =
    branch.metaTitle ||
    `Nursing Care in ${branch.name}, ${location.name} | Medizone`;
  const description =
    branch.metaDescription ||
    `Medizone Nursing Services at ${branch.address}. 24/7 home healthcare in ${location.name}. Call ${branch.phone || location.phone}.`;
  const url = `https://medizonenursingservices.com/locations/${location.slug}/${branch.slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url },
    other: {
      "geo.placename": branch.locality || location.name,
      "geo.region": location.state,
      ...(branch.latitude && branch.longitude
        ? { "geo.position": `${branch.latitude};${branch.longitude}` }
        : {}),
    },
  };
}

export default async function BranchLocationPage({ params }: Props) {
  const { city, branch: branchSlug } = await params;
  const data = await fetchPublicBranch(city, branchSlug);
  if (!data) notFound();
  const { location, branch } = data;
  const phone = branch.phone || location.phone;
  const email = branch.email || location.email;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(branchJsonLd(location, branch)),
        }}
      />
      <main className="min-h-screen bg-white">
        <Header />
        <PageHero
          icon={<MapPin className="w-4 h-4" />}
          badge={`${branch.name}, ${location.name}`}
          title="Nursing Care in"
          subtitle={branch.locality || branch.name}
          description={`Professional home healthcare from our ${branch.name} office in ${location.name}, ${location.state}.`}
          highlightedWords={["home healthcare"]}
        />

        <section className="py-16">
          <div className="container px-4 mx-auto grid gap-10 lg:grid-cols-2">
            <div className="space-y-4">
              <h2 className="text-3xl font-black text-slate-900">
                Visit our {branch.name} office
              </h2>
              <p className="text-lg text-slate-600">
                {location.description}
              </p>
              <div className="space-y-3 p-6 bg-orange-50 rounded-2xl">
                <p className="flex items-start gap-2">
                  <MapPin className="w-5 h-5 mt-1 text-orange-600" />
                  <span>{branch.address}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-5 h-5 text-orange-600" />
                  <a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-5 h-5 text-orange-600" />
                  {email}
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-orange-600" />
                  {branch.hours || "24/7 Available"}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                {branch.mapsUrl ? (
                  <a
                    href={branch.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 font-semibold border rounded-xl"
                  >
                    Get directions <ExternalLink className="w-4 h-4" />
                  </a>
                ) : null}
                {branch.gmbUrl ? (
                  <a
                    href={branch.gmbUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 font-semibold border rounded-xl"
                  >
                    Google Business Profile <ExternalLink className="w-4 h-4" />
                  </a>
                ) : null}
                <Link
                  href={`/locations/${location.slug}`}
                  className="inline-flex items-center px-4 py-2 font-semibold text-[#525fe1]"
                >
                  All {location.name} branches
                </Link>
              </div>
              <BookConsultationButton className="bg-[#ee7f1a] text-white px-6 py-3 rounded-xl font-bold">
                Book consultation
              </BookConsultationButton>
            </div>
            <div>
              {branch.mapEmbedUrl ? (
                <iframe
                  title={`${branch.name} map`}
                  src={branch.mapEmbedUrl}
                  className="w-full h-[420px] rounded-3xl border-0 shadow-xl"
                  loading="lazy"
                />
              ) : (
                <div className="h-[420px] rounded-3xl bg-slate-100 flex items-center justify-center text-slate-500">
                  Map embed URL not set yet
                </div>
              )}
            </div>
          </div>
        </section>

        <Contact
          cityName={location.name}
          source={`Location Page - ${location.name} - ${branch.name}`}
        />
        <Footer />
      </main>
    </>
  );
}
