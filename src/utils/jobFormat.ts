/** Display salary with Indian rupee symbol (₹). Normalizes Rs./INR when present. */
export function formatSalaryInRupees(salary: string | undefined | null): string {
  if (salary == null || String(salary).trim() === "") return "—";
  let s = String(salary).trim();
  if (/₹/.test(s)) return s;
  s = s
    .replace(/^\s*\$\s*/, "")
    .replace(/^\s*USD\s*/i, "")
    .replace(/^\s*Rs\.?\s*/i, "")
    .replace(/^\s*INR\.?\s*/i, "")
    .trim();
  return `₹${s}`;
}

export type JobRequirementSection = { heading: string; content: string };

export function parseJobRequirementsSections(
  text: string | undefined | null
): JobRequirementSection[] {
  if (!text?.trim()) return [];
  const raw = text.replace(/\r\n/g, "\n");
  const lines = raw.split("\n");

  const isHeader = (line: string) =>
    /^(Eligibility|Benefits|How to apply)\s*:?\s*$/i.test(line.trim());

  const headerTitle = (line: string) => {
    const m = line
      .trim()
      .match(/^(Eligibility|Benefits|How to apply)\s*:?\s*$/i);
    return m ? m[1] : "Details";
  };

  const sections: JobRequirementSection[] = [];
  let currentHeading = "Eligibility, benefits & how to apply";
  const buffer: string[] = [];

  for (const line of lines) {
    if (isHeader(line)) {
      if (buffer.length) {
        sections.push({
          heading: currentHeading,
          content: buffer.join("\n").trim(),
        });
        buffer.length = 0;
      }
      currentHeading = headerTitle(line);
    } else {
      buffer.push(line);
    }
  }
  if (buffer.length) {
    sections.push({
      heading: currentHeading,
      content: buffer.join("\n").trim(),
    });
  }
  if (sections.length === 0 && raw.trim()) {
    return [
      { heading: "Eligibility, benefits & how to apply", content: raw.trim() },
    ];
  }
  return sections;
}

/** DD-MM-YYYY for job posted date (ISO or parseable string). */
export function formatJobPostedDate(value: string | undefined | null): string {
  if (!value?.trim()) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value.trim();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(d.getDate())}-${pad(d.getMonth() + 1)}-${d.getFullYear()}`;
}

/** Same as formatJobPostedDate but returns an em dash when missing (matches CRM “Post date”). */
export function formatJobPostedDateOrDash(
  value: string | undefined | null
): string {
  const s = formatJobPostedDate(value);
  return s || "—";
}

export function displayOrDash(value: string | undefined | null): string {
  const s = value != null ? String(value).trim() : "";
  return s || "—";
}
