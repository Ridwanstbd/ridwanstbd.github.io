import type { HireContent } from "./types";

export const en: HireContent = {
  metadata: {
    title: "Ridwan Setio Budi | Backend & Fullstack Developer",
    description:
      "Backend and fullstack developer working with Laravel, Go and MySQL. Building business systems used in production since January 2024.",
  },
  downloadCv: "Download CV",
  cvHref: "https://drive.google.com/uc?export=download&id=112gFuIPhVEpO3g-DaLjEFAHE0cEAQHLY",
  contactMe: "Contact me",
  whatsappMessage: "Hi Ridwan, I saw your hiring page and would like to discuss a role: ",
  hero: {
    title: "Backend & Fullstack Developer for systems people *use every day*",
    text: "I'm Ridwan Setio Budi. Since January 2024 I've built stock, point-of-sale, e-commerce and API systems, both solo and in a team. I'm open to Backend or Fullstack Developer roles.",
  },
  factsTitle: "Quick facts",
  facts: [
    { label: "Based in", value: "Magetan, East Java, Indonesia" },
    { label: "Employment type", value: "Full-time and contract" },
    {
      label: "Work location",
      value: "Remote APAC, also open to on-site in Greater Solo and East Java",
    },
    { label: "Available from", value: "7 January 2027" },
  ],
  proofTitle: "Proof *at a glance*",
  proofs: [
    { stat: "295 endpoints", text: "migrated from Laravel to Go and deployed" },
    { stat: "9 modules", text: "in a multi-warehouse stock system, used daily since January 2024" },
    { stat: "5 user roles", text: "served by one point-of-sale API" },
  ],
  projectsTitle: "Selected *projects*",
  labels: {
    role: "Role",
    when: "When",
    stack: "Stack",
    link: "Link",
    problem: "Problem",
    work: "What I did",
    result: "Result",
    lesson: "What I'd do differently",
  },
  projects: [
    {
      title: "Laravel to Go API migration",
      role: "Developer at PT Sukses Sistem Nusantara (EstontInc). The lead set the goal and constraints; I did the migration and verification.",
      when: "November 2026",
      stack: "Go (net/http), Redis, Laravel",
      problem:
        "The production API of a medical education platform needed to be faster and lighter on RAM, while other systems already depended on its exact responses.",
      work: "Migrated 295 endpoints to Go's standard library, matched the production cache, and ported the latest Laravel fixes before testing.",
      result:
        "All 295 endpoints were merged and deployed on 28 November 2026, with existing integrations still running.",
      lesson:
        "Build automated contract tests on day one to compare Laravel and Go responses.",
    },
    {
      title: "Multi-warehouse stock system",
      role: "Solo developer for PT Eleanor Project Global Indonesia, working directly with the owner",
      when: "January to October 2024, maintained since",
      stack: "PHP, MySQL triggers, PDF reports",
      problem:
        "Goods were spread across several warehouses, and counts had to stay correct every time something came in, went out or moved.",
      work: "Built 9 modules, separated product data from per-warehouse stock, and updated balances with MySQL triggers in the same transaction.",
      result: "In daily use since January 2024.",
      lesson: "Separate product and stock data from version one.",
    },
    {
      title: "WhatsApp-based e-commerce",
      role: "Solo developer for PT Eleanor Project Global Indonesia",
      when: "June 2024 to October 2025",
      stack: "Laravel 11, Docker, JNE API",
      link: "https://eleanorfarm.com",
      problem:
        "Selling through chat meant shipping costs, waybills and vouchers were handled manually.",
      work: "Built WhatsApp OTP login, JNE integration for shipping costs, waybills and tracking, QR vouchers, and Docker deployment.",
      result: "Delivered through 35 reviewed pull requests.",
    },
  ],
  moreTitle: "More *projects*",
  more: [
    {
      title: "Point-of-sale API and app",
      text: "JWT login for 5 roles, camera barcode scanning and Bluetooth receipt printing.",
      stack: "CodeIgniter 4, React Native",
    },
    {
      title: "WordPress to CMS product sync",
      text: "Re-running the sync no longer creates duplicates, and failed items are recorded.",
      stack: "Laravel, WordPress REST API",
    },
    {
      title: "Village administration system",
      text: "Web lead in a university community-service team, then paid follow-up work. Live on desa.id since June 2026.",
      stack: "Laravel 10, MySQL",
      link: "https://luworo-madiunkab.desa.id",
    },
  ],
  allProjects: { label: "See all projects", href: "/#karya" },
  skillsTitle: "Skills",
  skills: [
    { label: "Backend", value: "PHP, Laravel, CodeIgniter 4, Go, Node.js, REST APIs, JWT" },
    { label: "Data", value: "MySQL (including triggers), Redis" },
    { label: "Mobile and frontend", value: "React Native, Bootstrap" },
    { label: "Deployment", value: "Docker, Google Play releases" },
    { label: "Integrations", value: "JNE courier, WhatsApp OTP, WordPress REST API" },
  ],
  principlesTitle: "How I *work*",
  principles: [
    {
      title: "I look for the root cause",
      text: "I fix the data at its source, not just the symptom.",
    },
    {
      title: "I ask before I write code",
      text: "I confirm constraints and production conditions first.",
    },
    {
      title: "I raise limits early",
      text: "If an integration can't do what's needed, I say so before building on it.",
    },
  ],
  testimonialTitle: "Testimonial",
  testimonialSource: "CTO of PT Sukses Sistem Nusantara",
  educationTitle: "Education",
  education: "Bachelor's degree in Informatics, Universitas PGRI Madiun, 2026",
  closing: {
    title: "Looking for a *Backend or Fullstack Developer?*",
    text: "Send me the job description. I'm happy to talk through the technical decisions behind any project on this page.",
  },
};
