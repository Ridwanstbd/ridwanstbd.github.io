const email = "ridwansetiobudi77@gmail.com";
const subject = "Remote Fullstack Developer Opportunity";

/** Identitas, kontak, dan harga. Ubah di sini, seluruh halaman ikut berubah. */
export const site = {
  name: "Ridwan Setio Budi",
  jobTitle: "Remote Fullstack Developer",
  address: "Duwet Bendo, Magetan, East Java, Indonesia",
  email,
  price: "8–12 USD per hour, depending on scope",
  ctaLabel: "Email Me About Your Project",
  ctaHref: `https://mail.google.com/mail/?view=cm&to=${email}&su=${encodeURIComponent(subject)}`,
  resultsDisclaimer:
    "Results vary by project, depending on scope, data and how the system is used.",
} as const;
