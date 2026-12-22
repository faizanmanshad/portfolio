/**
 * Global Site Configuration & Metadata
 *
 * Controls site-wide titles, meta descriptions, canonical domain,
 * and verified profile URLs for SEO and structured data.
 */

export const SITE_URL = "https://faizanmanshad.com";
export const SITE_NAME = "Faizan Manshad";
export const MEDIA_BASE_URL = "https://media.faizanmanshad.com";

export const SITE_METADATA = {
  // Default metadata used when a specific page doesn't provide its own
  default: {
    title: "Faizan Manshad",
    description:
      "Faizan Manshad’s civil engineering portfolio, including Revit drawings, construction experience, and research on mobile augmented reality.",
  },

  // Specific page metadata
  home: {
    title: "Faizan Manshad — Civil Engineer, BIM & Structural Design",
    description:
      "Portfolio of Faizan Manshad, civil engineering graduate, Revit BIM drafter at Urbana, and Associate Civil Engineer at OpenSpace, featuring structural design, BIM workflows, and augmented reality research.",
  },

  academic: {
    title: "Academic Portfolio | Faizan Manshad",
    description:
      "Complete academic dossier of Faizan Manshad: education, research, work experience, engineering projects, certifications, honors, and IELTS 8.0 English proficiency.",
  },

  contact: {
    title: "Contact | Faizan Manshad",
    description:
      "Contact Faizan Manshad for civil engineering, Revit BIM drafting, digital construction, and research inquiries.",
  },
};

export const contactEmail = "contactfaizanmanshad@gmail.com";
export const linkedInProfile = "https://www.linkedin.com/in/faizanmanshad/";
export const verifiedProfileUrls = [
  linkedInProfile,
  "https://urbana.au/quick-links/team/#Faizan-Manshad",
];
