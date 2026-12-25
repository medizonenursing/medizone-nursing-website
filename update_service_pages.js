const fs = require("fs");
const path = require("path");

// List of service pages to update
const servicePages = [
  "ayahs-baby-elder-care/page.tsx",
  "injection-on-call/page.tsx",
  "lab-tests/page.tsx",
  "male-female-nurses/page.tsx",
  "male-female-nursing-attendants/page.tsx",
  "medical-equipment-rent-sale/page.tsx",
  "pediatric-care/page.tsx",
  "physiotherapy/page.tsx",
  "post-operative-care/page.tsx",
  "rehabilitation-services/page.tsx",
  "tracheostomy-care-nurses/page.tsx",
];

const basePath =
  "/Users/noor-fahad/Downloads/IMP-DOCS/medizon/src/app/services";

// Function to update a service page
function updateServicePage(pagePath) {
  const fullPath = path.join(basePath, pagePath);

  if (!fs.existsSync(fullPath)) {
    console.log(`File not found: ${fullPath}`);
    return;
  }

  let content = fs.readFileSync(fullPath, "utf8");

  // Add ServiceCTA import if not already present
  if (!content.includes('import ServiceCTA from "@/components/ServiceCTA";')) {
    // Find the last import statement and add ServiceCTA import after it
    const importRegex = /(import.*?from.*?;)/g;
    const imports = content.match(importRegex);
    if (imports) {
      const lastImport = imports[imports.length - 1];
      content = content.replace(
        lastImport,
        lastImport + '\nimport ServiceCTA from "@/components/ServiceCTA";'
      );
    }
  }

  // Replace CTA sections with ServiceCTA component
  const ctaRegex = /{\/\* CTA Section \*\/}[\s\S]*?<\/section>/g;
  const ctaMatches = content.match(ctaRegex);

  if (ctaMatches) {
    ctaMatches.forEach((match) => {
      // Extract title and description from the match
      const titleMatch = match.match(/<h2[^>]*>([^<]+)<\/h2>/);
      const descMatch = match.match(/<p[^>]*>([^<]+)<\/p>/);

      const title = titleMatch ? titleMatch[1].trim() : "Ready to Get Started?";
      const description = descMatch
        ? descMatch[1].trim()
        : "Contact us today to discuss your healthcare needs and get a personalized care plan.";

      // Check if it's a gradient background
      const isGradient = match.includes(
        "bg-gradient-to-r from-[#ee7f1a] via-[#525fe1] to-[#1ba3e5]"
      );
      const isBookNow =
        match.includes("Book Consultation") &&
        match.includes('href="/contact"');

      let replacement = `        {/* CTA Section */}
        <ServiceCTA 
          title="${title}"
          description="${description}"`;

      if (isBookNow) {
        replacement += `
          showBookNow={true}
          bookNowLink="/contact"`;
      }

      if (isGradient) {
        replacement += `
          className="py-16 bg-gradient-to-r from-[#ee7f1a] via-[#525fe1] to-[#1ba3e5]"`;
      }

      replacement += `
        />`;

      content = content.replace(match, replacement);
    });
  }

  // Write the updated content back to the file
  fs.writeFileSync(fullPath, content);
  console.log(`Updated: ${pagePath}`);
}

// Update all service pages
servicePages.forEach(updateServicePage);

console.log("All service pages updated successfully!");
