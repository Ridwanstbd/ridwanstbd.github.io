import type { Project } from "@/types/project";

export const affiliateSystem: Project = {
  title: "TikTok affiliate checks that took an hour",
  slug: "tiktok-affiliate-management-system",
  typeLabel: "Thesis project",
  card: {
    problem: "A marketing supervisor checked affiliate activity one by one, by hand.",
    solution:
      "A dashboard that calculates the profit and loss of affiliate partnerships and connects to courier data.",
    result: "From 1 hour to 10 minutes per check.",
  },
  type: "Client project",
  category: "Dashboard",
  role: "Solo developer for PT Eleanor Project Global Indonesia (Eleanor Farm), working directly with the owner",
  period: "Feb – Jul 2026",
  problem:
    "A marketing supervisor checked affiliate activity by hand; each round took about an hour.",
  solution:
    "ROI analysis dashboard with a courier API integration, built end to end with UML and a Waterfall process (thesis, Mar–Jul 2026).",
  result: "1 hour → 10 minutes per check (−83%) · SUS 91.35 (Excellent, 21 respondents)",
  stack: "Laravel, MySQL, Courier API",
  link: "eprint.unipma.ac.id/8297",
  cover: "placeholder",
  decisions: [
    {
      title: "Confirm the real problem before building anything",
      role: "My call",
      context:
        'The brief was one line: "we need a system to manage our TikTok affiliates." My first reading was a reporting tool: the admin uploads TikTok\'s CSV reports, the backend parses them and the dashboard shows performance.',
      options: [
        {
          text: "Build the CSV import and analytics dashboard from my own reading of the brief",
          chosen: false,
        },
        {
          text: "Write my assumption down, send it to the owner to correct, and keep asking until the core problem was clear",
          chosen: true,
        },
      ],
      reason:
        'The owner corrected me: sales data already lives on the seller side, so a CSV importer would duplicate it. The real pain was operational. Sample requests and video-link submissions from affiliates were scattered across WhatsApp chats. The scope changed from "analytics dashboard" to "sample-request and video-reporting workflow". Building from my first assumption would have produced a parser for data nobody needed.',
    },
    {
      title: "Ask the business rule, don't invent it",
      role: "My call",
      context:
        "Affiliates who break the rules can be blacklisted. The code could treat a blacklist as permanent or as resettable, and either choice changes how admins work.",
      options: [
        {
          text: "Pick one behaviour in code and let the client discover it later",
          chosen: false,
        },
        {
          text: "Ask the owner before implementing: can a blacklist be reset, or is it permanent?",
          chosen: true,
        },
      ],
      reason:
        "It's a business policy, not a technical detail. If I guess wrong, it turns into a support issue as soon as the first affiliate appeals.",
    },
  ],
  lesson:
    "For every new request I now write a one-paragraph problem summary and get it approved before designing a single screen.",
};
