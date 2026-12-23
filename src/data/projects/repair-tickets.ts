import type { Project } from "@/types/project";

export const repairTickets: Project = {
  title: "Inventory & repair ticket system",
  type: "Client project",
  category: "Web app",
  role: "Developer at PT Sukses Sistem Nusantara (EstontInc), with a project lead",
  period: "Apr – Aug 2026",
  problem:
    "Four user roles had to manage consumable parts and repair tickets without stepping on each other.",
  solution:
    "Role-based access and CRUD for consumable parts, tested module by module and role by role.",
  result: "9 bugs found and fixed before go-live",
  stack: "Laravel, TypeScript, RBAC",
  cover: "placeholder",
  decisions: [
    {
      title: "Test every action as every role, and log the root cause",
      role: "My call",
      context: "After a large FE and BE rework, the system had to be demo-ready the next day.",
      options: [
        {
          text: "Click through the main happy path as an admin",
          chosen: false,
        },
        {
          text: "Run every action as each role, writing down each bug with its cause and fix",
          chosen: true,
        },
      ],
      reason:
        "Bugs hide in the roles you don't log in as. Three examples: a form that failed silently because an address field was validated as required but had no asterisk; work durations missing because an Eloquent $appends block had been removed; engineers unable to start a ticket because arrived_at was required, fixed with a config default.",
    },
    {
      title: "Grant a shortcut without changing the workflow",
      role: "My call",
      context:
        "The client wanted warehouse admins to add items directly, skipping the request-approval flow, but asked that the flow itself stay the same.",
      options: [
        {
          text: "Rewrite the request flow to allow direct adds",
          chosen: false,
        },
        {
          text: "Give a permission through a pair of seeders, one to grant and one to revoke",
          chosen: true,
        },
      ],
      reason:
        "The shortcut can be switched off with one command, without a deploy or code change, if the client changes their mind.",
    },
    {
      title: "Pick parts by physical unit, not by product",
      role: "Joint call with the lead",
      context:
        'Consumable parts replaced a "damage category" field on tickets. A product like a UPS can have several units, each with its own serial number and status.',
      options: [
        {
          text: "A separate consumable-parts list, unrelated to existing products",
          chosen: false,
        },
        {
          text: "Link consumables to existing products, and list available units by serial number",
          chosen: true,
        },
      ],
      reason:
        "Availability belongs to the physical unit. Picking a product would leave the system not knowing which unit was used.",
    },
  ],
};
