import type { Project } from "@/types/project";

export const wordpressSync: Project = {
  title: "WordPress to CMS product sync",
  type: "Client project",
  category: "API",
  role: "Developer at PT Sukses Sistem Nusantara (EstontInc), with a project lead",
  period: "May 2025",
  problem:
    "On a design-asset marketplace, products synced from a WordPress API into a Laravel CMS: some failed to import, the server always reported success, large syncs timed out, and the client feared duplicates.",
  solution:
    "Fixed the data at its source, replaced a fixed timeout with paged fetching, surfaced real errors, and made re-syncs idempotent.",
  result:
    "Re-running the sync no longer creates duplicates, and failed items show up in a sync history",
  stack: "Laravel, WordPress REST API",
  cover: "none",
  decisions: [
    {
      title: "Fix the source data instead of loosening the schema",
      role: "My diagnosis, joint call with the lead",
      context:
        "The logs showed a foreign-key violation on collection_id = 0. The API was sending products with no category.",
      options: [
        {
          text: "Make the relation nullable so everything imports",
          chosen: false,
        },
        {
          text: "Have the API skip products without a category, and report it to the API owner",
          chosen: true,
        },
      ],
      reason:
        "A CMS full of uncategorised orphan products is worse than a short report of items that were skipped.",
    },
    {
      title: "Page the fetch instead of raising the timeout",
      role: "Lead's call after review",
      context: "I had first raised a fixed timeout. The lead rejected it in review.",
      options: [
        {
          text: "A higher fixed timeout",
          chosen: false,
        },
        {
          text: "Paged or AJAX fetching, with a loading overlay that blocks navigation mid-sync",
          chosen: true,
        },
      ],
      reason: "A bigger timeout only delays the failure as the catalogue grows.",
    },
    {
      title: "Stop reporting success when the sync failed",
      role: "My call",
      context:
        "The controller always returned 200, so a failed sync looked successful on the server.",
      options: [
        {
          text: "Leave it, and debug from user reports",
          chosen: false,
        },
        {
          text: "try/catch with real error responses, plus a per-item failure log in the sync history",
          chosen: true,
        },
      ],
      reason: "A misleading 200 made us guess for longer than the actual bug needed.",
    },
  ],
  smallerCalls: [
    "Re-running the sync replaces old data instead of adding to it, so products aren't duplicated.",
    "The API key moved from code to .env.",
  ],
  lesson: "Every endpoint I write now returns an honest status code from day one.",
};
