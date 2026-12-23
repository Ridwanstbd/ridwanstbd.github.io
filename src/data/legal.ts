import { site } from "./site";

export interface LegalDocument {
  id: string;
  title: string;
  clauses: { title: string; text: string }[];
}

// GANTI: tinjau ulang teks ini sebelum tayang
export const legalDocuments: LegalDocument[] = [
  {
    id: "syarat-ketentuan",
    title: "Terms & Conditions",
    clauses: [
      {
        title: "Provider.",
        text: `Services are provided by ${site.name}, Duwet Bendo, Magetan, Indonesia. Contact: ${site.email}.`,
      },
      {
        title: "How to order.",
        text: "Orders start by sending an email through the button on this page. Scope, price and schedule are agreed in writing before work begins.",
      },
      {
        title: "Price and payment.",
        text: `The rate is ${site.price}. The payment scheme follows the client's preference (hourly, monthly contract, milestones, or fixed price per project) and is agreed in writing before work begins.`,
      },
    ],
  },
  {
    id: "kebijakan-privasi",
    title: "Privacy Policy",
    clauses: [
      { title: "Data controller.", text: `${site.name}. Contact: ${site.email}.` },
      {
        title: "Data collected.",
        text: "This page has no forms. We only receive what you send yourself by email, such as your name, email address and message. This page does not use analytics or advertising cookies, pixels or trackers. The email button opens Gmail, which is run by Google under its own privacy policy.",
      },
      {
        title: "How data is used.",
        text: "Only to reply to your enquiry, prepare a proposal, and deliver the agreed project.",
      },
      { title: "Not sold.", text: "Your data is never sold or rented to third parties." },
      {
        title: "Deletion.",
        text: `You can ask for your data to be deleted by emailing ${site.email}.`,
      },
    ],
  },
];
