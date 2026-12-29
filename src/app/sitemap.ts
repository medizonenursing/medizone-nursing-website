import { MetadataRoute } from "next";
import { fetchPublicLocations } from "@/lib/api";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://medizonenursingservices.com";
  const locations = await fetchPublicLocations();

  // Static pages
  const staticPages = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/locations`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/equipment`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/lab-tests`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/gallery`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
    {
      url: `${baseUrl}/careers`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
    {
      url: `${baseUrl}/partner-with-us`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
  ];

  // Service pages
  const servicePages = [
    "patient-care-at-home",
    "male-female-nurses",
    "male-female-nursing-attendants",
    "elder-old-senior-citizen-takecare",
    "physiotherapy-service",
    "ayahs-for-baby-elder-care",
    "baby-care-new-born-baby-care",
    "tracheostomy-care",
    "injection-on-call",
    "medical-equipment-rent-sale",
    "post-operative-care",
    "rehabilitation-services",
    "icu-setup-at-home",
    "doctor-consultation",
    "dementia-care-at-home",
    "alzheimers-care-at-home",
    "parkinsons-care-at-home",
  ].map((service) => ({
    url: `${baseUrl}/services/${service}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // Location pages
  const locationPages = locations.flatMap((location) => {
    const city = {
      url: `${baseUrl}/locations/${location.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: location.isMain ? 0.9 : 0.8,
    };
    const branches = (location.branches || []).map((branch) => ({
      url: `${baseUrl}/locations/${location.slug}/${branch.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.75,
    }));
    return [city, ...branches];
  });

  // Blog pages (if you have them)
  const blogPages = [
    "nursing-care-tips",
    "home-healthcare-benefits",
    "elderly-care-guide",
  ].map((blog) => ({
    url: `${baseUrl}/blogs/${blog}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...servicePages, ...locationPages, ...blogPages];
}
