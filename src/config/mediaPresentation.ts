export interface MediaPresentation {
  /** The max width of the outer container in pixels. e.g., 320 */
  frameWidth: number;
  /** The max height of the outer container in pixels. e.g., 420 */
  frameHeight: number;
  /** Image rotation in degrees (e.g., 90, -90, 180). Positive is clockwise. */
  rotation: number;
  /** Image scale multiplier (1 = 100%, 1.5 = 150%). Used for zooming in/out. */
  scale: number;
  /** How the image should fit in the frame. Usually "contain" or "cover". */
  objectFit: "contain" | "cover" | "fill" | "none" | "scale-down";
  /** Alignment of the image within the frame. e.g., "50% 50%", "top center". */
  objectPosition: string;
  /** Percentage of the image to crop from the top edge (0 to 100). */
  cropTop: number;
  /** Percentage of the image to crop from the right edge (0 to 100). */
  cropRight: number;
  /** Percentage of the image to crop from the bottom edge (0 to 100). */
  cropBottom: number;
  /** Percentage of the image to crop from the left edge (0 to 100). */
  cropLeft: number;
}

export const defaultPresentation: MediaPresentation = {
  frameWidth: 320,
  frameHeight: 420,
  rotation: 0,
  scale: 1,
  objectFit: "contain",
  objectPosition: "50% 50%",
  cropTop: 0,
  cropRight: 0,
  cropBottom: 0,
  cropLeft: 0,
};

/**
 * Configure presentation settings for individual R2 images.
 * You only need to provide the fields you want to override from the defaults.
 */
export const mediaPresentationConfig: Record<string, Partial<MediaPresentation>> = {
  // Education documents: edit each entry independently. Rotation is clockwise.
  "07-transcript-degree/display/degree-front.webp": { rotation: 90 },
  "07-transcript-degree/display/transcript-front.webp": { rotation: 0 },
  "07-transcript-degree/display/hssc-certificate.webp": { rotation: 0 },
  "07-transcript-degree/display/hssc-marksheet.webp": { rotation: 0 },
  "07-transcript-degree/display/ssc-certificate.webp": { rotation: 0 },
  "07-transcript-degree/display/ssc-marksheet.webp": { rotation: 0 },
  "01-honors-awards/display/2nd-position-truss-bridge-competition.webp": {
    frameWidth: 320,
    frameHeight: 420,
    rotation: 90,
    scale: 1,
    objectFit: "contain",
    objectPosition: "50% 50%",
    cropTop: 0,
    cropRight: 0,
    cropBottom: 0,
    cropLeft: 0,
  },
  "01-honors-awards/display/2nd-position-truss-bridge-competition-2.webp": { frameWidth: 420, frameHeight: 320 },
  "01-honors-awards/display/2nd-truss-bridge-competition-certificate-recieving.webp": { frameWidth: 420, frameHeight: 320 },
  "01-honors-awards/display/3rd-position-openhouse-job-fair.webp": { frameWidth: 420, frameHeight: 320 },
  "01-honors-awards/display/3rd-position-open-house-certificate-recieving.webp": { frameWidth: 420, frameHeight: 320 },
  "01-honors-awards/display/primeminister-laptop-scheme.webp": { frameWidth: 420, frameHeight: 320 },
  "01-honors-awards/display/survey-best-group-certificate.webp": { frameWidth: 420, frameHeight: 320 },
  "01-honors-awards/display/survey-camp-certificate-recieving.webp": { frameWidth: 420, frameHeight: 320 },
  "01-honors-awards/display/survey-camp-whole-batch.webp": { frameWidth: 420, frameHeight: 320 },

  // Internships
  "06-internship-certificate/display/internship-cert-simco.webp": { frameWidth: 320, frameHeight: 420 },
  "06-internship-certificate/display/simco-site-image-1.webp": { frameWidth: 320, frameHeight: 420 },
  "06-internship-certificate/display/simco-site-image-2.webp": { frameWidth: 420, frameHeight: 320 },
  "06-internship-certificate/display/internship-cert-mount-khalid.webp": { frameWidth: 320, frameHeight: 420 },
  "06-internship-certificate/display/mk-group-photo-1.webp": { frameWidth: 420, frameHeight: 320 },
  "06-internship-certificate/display/mk-group-photo-2.webp": { frameWidth: 420, frameHeight: 320 },
  "06-internship-certificate/display/mk-group-photo-3.webp": { frameWidth: 420, frameHeight: 320 },
  "06-internship-certificate/display/primeminister-laptop-scheme.webp": { frameWidth: 420, frameHeight: 320 },
  "06-internship-certificate/display/survey-best-group-certificate.webp": { frameWidth: 420, frameHeight: 320 },
  "06-internship-certificate/display/survey-camp-certificate-recieving.webp": { frameWidth: 420, frameHeight: 320 },
  "06-internship-certificate/display/survey-camp-whole-batch.webp": { frameWidth: 420, frameHeight: 320 },

  // Extracurricular / Journey (landscape by default)
  "03-extracurricular-activities/display/100m-relay-race.webp": { frameWidth: 420, frameHeight: 320 },
  "01-honors-awards/display/3rd-position-8th-class-certifcate.webp": { frameWidth: 420, frameHeight: 320 },
  "03-extracurricular-activities/display/aspire-certificate.webp": { frameWidth: 420, frameHeight: 320 },
  "03-extracurricular-activities/display/best-bowler.webp": { frameWidth: 420, frameHeight: 320 },
  "03-extracurricular-activities/display/cacio-conference.webp": { frameWidth: 420, frameHeight: 320 },
  "03-extracurricular-activities/display/cacia-recieving-certificate.webp": { frameWidth: 420, frameHeight: 320 },
  "03-extracurricular-activities/display/cricket-participation.webp": { frameWidth: 420, frameHeight: 320 },
  "03-extracurricular-activities/display/cricket-championship-team.webp": { frameWidth: 420, frameHeight: 320 },
  "03-extracurricular-activities/display/football-participation.webp": { frameWidth: 420, frameHeight: 320 },
  "03-extracurricular-activities/display/football-competition-team.webp": { frameWidth: 420, frameHeight: 320 },
  "03-extracurricular-activities/display/relay-race-team.webp": { frameWidth: 420, frameHeight: 320 },
  "03-extracurricular-activities/display/giki-ice-certificate.webp": { frameWidth: 420, frameHeight: 320 },
  "03-extracurricular-activities/display/giki-ice-bridge-module-1.webp": { frameWidth: 320, frameHeight: 420 },
  "03-extracurricular-activities/display/giki-ice-bridge-module-2.webp": { frameWidth: 320, frameHeight: 420 },
  "03-extracurricular-activities/display/giki-ice-group.webp": { frameWidth: 420, frameHeight: 320 },
  "03-extracurricular-activities/display/lgs-panel-discussion.webp": { frameWidth: 420, frameHeight: 320 },
  "03-extracurricular-activities/display/wed-2026.webp": { frameWidth: 420, frameHeight: 320 },
  "02-community-service/display/community-service-certificate.webp": { frameWidth: 420, frameHeight: 320 },
  "02-community-service/display/alkhidmat-professional-volunteer.webp": { frameWidth: 420, frameHeight: 320 },

  // Certifications & Professional Training (landscape by default)
  "04-certifications-professional-development/display/ai-fluency-framework-foundations.webp": { frameWidth: 420, frameHeight: 320 },
  "04-certifications-professional-development/display/autocad-2023-masterclass.webp": { frameWidth: 420, frameHeight: 320 },
  "04-certifications-professional-development/display/bim-graphic-presentation-design.webp": { frameWidth: 420, frameHeight: 320 },
  "04-certifications-professional-development/display/certificateofcompletion-learning-revit-2023.webp": { frameWidth: 420, frameHeight: 320 },
  "04-certifications-professional-development/display/certificateofcompletion-excel-essential-training-microsoft-365.webp": { frameWidth: 420, frameHeight: 320 },
  "04-certifications-professional-development/display/certificateofcompletion-understanding-augmented-and-virtual-reality-an-introduction.webp": { frameWidth: 420, frameHeight: 320 },
  "04-certifications-professional-development/display/master-structural-design-of-buildings.webp": { frameWidth: 420, frameHeight: 320 },
  "04-certifications-professional-development/display/revit-for-beginners-course-architecture-structure-mep.webp": { frameWidth: 420, frameHeight: 320 },
  "04-certifications-professional-development/display/one-day-workshop-on-introduction-to-r.webp": { frameWidth: 420, frameHeight: 320 },
  "04-certifications-professional-development/display/application-of-ai-ml-in-civil-engineering.webp": { frameWidth: 420, frameHeight: 320 },

  // Language Proficiency (portrait Test Report Form)
  "04-certifications-professional-development/display/faizan-manshad-ielts.webp": { frameWidth: 320, frameHeight: 420, rotation: 0 },

  // Extracurricular / Journey (stored portrait, needs rotation to become landscape)
  "03-extracurricular-activities/display/civil-mania-uow.webp": { rotation: 90 },
  "03-extracurricular-activities/display/civil-nexus-uow.webp": { rotation: 90 },
  "03-extracurricular-activities/display/omlascertificate.webp": { frameWidth: 320, frameHeight: 420, rotation: 0 },
  "03-extracurricular-activities/display/world-water-day-certificate.png": { frameWidth: 320, frameHeight: 420, rotation: 0 },
  "03-extracurricular-activities/display/uw-pofs-joint-conference.webp": { rotation: 90 },
};

export function getMediaPresentation(path: string): MediaPresentation {
  const custom = mediaPresentationConfig[path];
  return { ...defaultPresentation, ...custom };
}
