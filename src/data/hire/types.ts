export interface HireProject {
  title: string;
  role: string;
  when: string;
  stack: string;
  link?: string;
  problem: string;
  work: string;
  result: string;
  lesson?: string;
}

/** Teks halaman rekruter. Frasa aksen judul ditulis di antara tanda bintang. */
export interface HireContent {
  metadata: { title: string; description: string };
  downloadCv: string;
  cvHref: string;
  contactMe: string;
  whatsappMessage: string;
  hero: { title: string; text: string };
  factsTitle: string;
  facts: { label: string; value: string }[];
  proofTitle: string;
  proofs: { stat: string; text: string }[];
  projectsTitle: string;
  labels: Record<"role" | "when" | "stack" | "link" | "problem" | "work" | "result" | "lesson", string>;
  projects: HireProject[];
  moreTitle: string;
  more: { title: string; text: string; stack: string; link?: string }[];
  allProjects: { label: string; href: string };
  skillsTitle: string;
  skills: { label: string; value: string }[];
  principlesTitle: string;
  principles: { title: string; text: string }[];
  testimonialTitle: string;
  testimonialSource: string;
  educationTitle: string;
  education: string;
  closing: { title: string; text: string };
}
