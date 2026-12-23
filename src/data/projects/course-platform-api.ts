import type { Project } from "@/types/project";

export const coursePlatformApi: Project = {
  title: "REST API for a Japanese course platform",
  type: "Client project",
  category: "API",
  role: "Developer at PT Sukses Sistem Nusantara (EstontInc), with a project lead",
  period: "Dec 2025 – Feb 2026",
  problem: "The platform needed a backend for file uploads and tracking learning activity.",
  solution:
    "9+ Node.js endpoints including file upload and learning-activity tracking, delivered with a Postman collection.",
  result: "Positive feedback from the client at review",
  stack: "Node.js, REST API, Postman",
  cover: "placeholder",
  decisions: [
    {
      title: "Store lesson content as data, not as uploaded files",
      role: "Lead's call, I implemented it",
      context:
        "Course sections were authored in Excel. My first understanding was to store the uploaded file and save its path.",
      options: [
        {
          text: "Keep the Excel file and save its path",
          chosen: false,
        },
        {
          text: "Parse the sheet on upload and save its contents as JSON in the section record",
          chosen: true,
        },
      ],
      reason:
        "The app renders and queries the content. Nobody needs the original file, and JSON can be read without parsing a spreadsheet on every request.",
    },
    {
      title: "Compute activity duration on the server when the activity ends",
      role: "My call",
      context:
        "The app tracks how long a learner spends on a section, with a start call and an end call.",
      options: [
        {
          text: "Let the client send the duration",
          chosen: false,
        },
        {
          text: "Record the start time on start, and compute the duration on end",
          chosen: true,
        },
      ],
      reason: "The server owns both timestamps, so the duration can't be skewed by a device clock.",
    },
  ],
  smallerCalls: [
    "I had added Prisma, and the lead asked me to revert it as too heavy for this project. The existing migration script stayed.",
  ],
};
