/**
 * Base URL for the public Medizone API (gallery, blogs, equipment).
 * Set NEXT_PUBLIC_API_BASE_URL in .env to override (e.g. for staging).
 */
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
