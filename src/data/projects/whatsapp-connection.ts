import type { Project } from "@/types/project";

export const whatsappConnection: Project = {
  title: "WhatsApp connection in an AI e-commerce dashboard",
  type: "Client project",
  category: "Dashboard",
  role: "Developer at PT Sukses Sistem Nusantara (EstontInc), with a project lead",
  period: "Aug 2025",
  problem:
    "The QR code for linking a WhatsApp account was always rejected when scanned, while the same endpoint worked in Swagger.",
  solution:
    "Traced the bug to my own data transformation, then fixed status handling, chat polling and product-variant edits in the same module.",
  result: "WhatsApp linking and the chat module working before the client's deploy",
  stack: "Next.js 15, TypeScript, zod",
  cover: "none",
  decisions: [
    {
      title: "Suspect my own transformations first",
      role: "My call, the lead helped narrow it down",
      context:
        "Swagger proved the backend was correct, so the bug was somewhere between the API response and the screen. My first guess, the status-polling interval, was wrong. Opening the QR URL by hand and scanning it worked.",
      options: [
        {
          text: "Keep using the Image component, with extra configuration",
          chosen: false,
        },
        {
          text: "Render the QR data exactly as received, with no decodeURIComponent",
          chosen: true,
        },
      ],
      reason:
        "A QR code is data that must pass through untouched, not an image to optimise. The decode step I had added was corrupting it.",
    },
  ],
  smallerCalls: [
    "Connection status was read from the wrong level of the response (status instead of data.status).",
    "3-second chat polling was fighting with infinite scroll-up, and the history endpoint fired three times. Fixed both.",
    "Editing a product re-created its variants with random IDs because the variant ID wasn't in the payload. It's now sent, using PUT.",
    "The cancel-order endpoint only accepts the first two statuses. I documented this so it isn't mistaken for a frontend bug.",
  ],
  lesson:
    "Each transformation I add to API data goes on a list. When something breaks, that list is the first place I look.",
};
