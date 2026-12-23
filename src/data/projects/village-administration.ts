import type { Project } from "@/types/project";

export const villageAdministration: Project = {
  title: "Village administration system",
  type: "Client project",
  category: "Web app",
  role: "Web lead in a university community-service team (Nov – Dec 2025), then paid follow-up work for the village government (May – Oct 2026)",
  period: "Nov 2025 – Oct 2026",
  problem:
    "Residents had to come in person for letters, and website content depended on a developer.",
  solution:
    "Letters processed from any device; staff manage 5 content types themselves. Started as a university community-service project, later extended with a public-information (PPID) module as separate paid work.",
  result: "Live on the official desa.id domain since June 2026",
  stack: "Laravel 10, MySQL, Bootstrap 5, PhpWord, spatie/laravel-permission",
  link: "luworo-madiunkab.desa.id",
  demoUrl: "https://luworo-madiunkab.desa.id",
  cover: "placeholder",
  decisions: [
    {
      title: "Let village staff add new letter types without a developer",
      role: "My call",
      context:
        "Residents had to visit the office, fill in their details by hand, wait for staff to type the letter and come back to collect it. Status couldn't be tracked and the same data was retyped for every letter. Once the community-service team left, there would be no developer in the village.",
      options: [
        {
          text: "One hard-coded form and template per letter type: fast for the first few, but every new type needs a developer",
          chosen: false,
        },
        {
          text: "Dynamic templates: staff upload a Word file with placeholders, define its fields and attachment rules, and the request form is generated from that definition; the .docx letter is produced with PhpWord",
          chosen: true,
        },
      ],
      reason:
        "The measure of success was that the village could keep adding letter types after we left. Staff already work in Word, so the letter layout stays in their hands.",
    },
    {
      title: "Serve walk-in residents through the same system",
      role: "My call",
      context:
        "Some residents have no phone or account, but their requests still need to be recorded and reported.",
      options: [
        {
          text: "Keep walk-in requests on paper, outside the system",
          chosen: false,
        },
        {
          text: "Let admins file a request on a resident's behalf, marked as verified straight away",
          chosen: true,
        },
      ],
      reason:
        "Every letter goes through one workflow and shows up in the reports, whether the resident applied online or at the counter.",
    },
    {
      title: "WhatsApp notifications through a link, not a gateway",
      role: "My call",
      context:
        "Residents should hear when their letter is ready or rejected, and WhatsApp is what they actually read.",
      options: [
        {
          text: "A WhatsApp gateway that sends messages automatically",
          chosen: false,
        },
        {
          text: "A button that opens WhatsApp with a ready-to-send message",
          chosen: true,
        },
      ],
      reason:
        "A gateway means a monthly fee and a dedicated number the village would have to maintain on its own. The trade-off is that staff still press send themselves, and I documented that limitation.",
    },
    {
      title: "Structure the PPID module around the public-information law, not developer taste",
      role: "My call, with village staff as the client",
      context:
        "Separate paid work after the community-service project. Villages must publish public information such as budgets, regulations and financial reports under Law No. 14/2008 on Public Information Disclosure, but those documents had never been published and were hard to find. The first brief was just \"a PPID feature\". Before quoting, I asked whether one flat list was enough or whether documents should follow the law's categories. The client checked the regulation and asked another village whose PPID already worked well. The answer was the law's three classes. I sent a layout for approval before writing code.",
      options: [
        {
          text: "A form for staff to create every category themselves: flexible, but they start from a blank page and can misclassify",
          chosen: false,
        },
        {
          text: "Categories hard-coded by me: ready at once, but rigid if the rules change",
          chosen: false,
        },
        {
          text: "Both: a three-level structure (category → sub-category → PDF document) seeded with 3 categories and 25 sub-categories from the law, which staff can still edit",
          chosen: true,
        },
      ],
      reason:
        "The village starts with a structure that already matches the regulation, so staff only upload PDFs into the right place, and a rule change doesn't need a developer. The seeder is idempotent, so it can run on production without duplicating data.",
    },
  ],
  smallerCalls: [
    "Voice guidance for blind residents uses the browser's built-in Web Speech API, with no extra library. It's turned off for admins, and at the staff's request it reads only the content, without prefixes like \"Link\".",
    "PPID documents have draft and published states; the public can preview a PDF in a modal or download it under its original file name.",
    "Staff profiles: instead of long profile pages, I proposed a CV as a PDF opened from each official's card. Only PDFs are accepted so they open in the modal, and Word files are rejected with a clear message.",
    "I helped the village rent hosting and connect it to its desa.id domain through the communications ministry, then wrote as-built PRD and FRS documents from the source code for whoever maintains it next.",
  ],
  lesson:
    "I'd write automated authorization tests from day one: who may see and change whose requests. Writing the as-built docs, my code review found access rules that need tightening, and fixing them is next. I'd also settle display rules (like whether empty sub-categories are shown) together with the first layout, because that one changed twice after release.",
};
