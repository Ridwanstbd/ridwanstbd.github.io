import type { Project } from "@/types/project";

export const serverSecurity: Project = {
  title: "Server security check",
  type: "Client project",
  category: "Security",
  role: "At PT Sukses Sistem Nusantara (EstontInc): analysis by me; the lead applied the upgrades",
  period: "Oct 2026",
  problem: "Production servers were running outdated software versions.",
  solution:
    "Identified vulnerable PHP versions, wrote the upgrade steps, and set a minimum safe Node.js version.",
  result: "2 production servers covered",
  stack: "PHP, Node.js, Linux",
  cover: "none",
  decisions: [
    {
      title: "Give the version to install first, then explain why",
      role: "My call, after feedback",
      context:
        "For a Node.js zlib/Brotli vulnerability, my first write-up explained the attack in detail. The lead asked for the conclusion: which version, changed to what.",
      options: [
        {
          text: "A long explanation of the vulnerability",
          chosen: false,
        },
        {
          text: "Minimum patched versions per release line, plus temporary mitigations until the upgrade",
          chosen: true,
        },
      ],
      reason:
        "The person acting on it needs a version number, not a lecture. The mitigations were turning off request decompression in the body parser and rejecting Brotli-encoded requests at the reverse proxy.",
    },
    {
      title: "Check exposure before raising an alarm",
      role: "My call",
      context: "A TLS advisory for the Dart/Flutter SDK came up.",
      options: [
        {
          text: "Treat it as urgent across all projects",
          chosen: false,
        },
        {
          text: "Check our stack first",
          chosen: true,
        },
      ],
      reason:
        "All our mobile apps are React Native, so we weren't affected, and nobody lost a day to it.",
    },
  ],
  lesson: "Lead with the answer, then the explanation.",
};
