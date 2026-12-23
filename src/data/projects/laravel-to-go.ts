import type { Project } from "@/types/project";

export const laravelToGo: Project = {
  title: "Laravel to Go API migration",
  type: "Client project",
  category: "API",
  role: "At PT Sukses Sistem Nusantara (EstontInc): the lead set the goal and constraints; I did the migration and verification",
  period: "Nov 2026",
  problem:
    "The production Laravel API of a medical education platform needed to be faster and lighter on RAM, while other systems already depended on its exact responses.",
  solution:
    "Migrated 295 endpoints to Go on the standard library (net/http with Go 1.22+ ServeMux), on a separate branch, with test results documented in the README.",
  result:
    "295 endpoints merged and deployed on 28 November 2026, with existing integrations still running",
  stack: "Go (net/http), Redis, Laravel (source)",
  cover: "none",
  decisions: [
    {
      title: "Standard library instead of a web framework",
      role: "Lead's call, I implemented it",
      context: "I asked before writing any code: net/http, or a framework like Gin, Echo or chi?",
      options: [
        {
          text: "A framework, for faster routing code",
          chosen: false,
        },
        {
          text: "net/http with the built-in ServeMux",
          chosen: true,
        },
      ],
      reason:
        "Faster and lower RAM, which was the point of the migration, and fewer dependencies that could pick up CVEs.",
    },
    {
      title: "Match production, not my laptop",
      role: "My call",
      context:
        "Behaviour had to stay identical. A cache layer that behaves differently from production would only break once it's live.",
      options: [
        {
          text: "Use whatever cache driver my local setup had",
          chosen: false,
        },
        {
          text: "Ask which cache driver production uses (Redis) and match it",
          chosen: true,
        },
      ],
      reason: '"Identical behaviour" has to mean identical to production.',
    },
    {
      title: "Re-sync with the old codebase before testing",
      role: "My call",
      context: "The Laravel repo kept receiving fixes during the migration.",
      options: [
        {
          text: "Test against the snapshot I started from",
          chosen: false,
        },
        {
          text: "Pull the latest Laravel, port the new fixes to Go, then test",
          chosen: true,
        },
      ],
      reason: "Otherwise the Go version would quietly bring back bugs that had already been fixed.",
    },
  ],
  lesson:
    "I'd build automated contract tests on day one, comparing Laravel and Go responses per endpoint. With 295 endpoints, checking by hand is slow and easy to get wrong.",
};
