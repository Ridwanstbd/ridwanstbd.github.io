import type { Project } from "@/types/project";

export const analyticsDashboard: Project = {
  title: "Analytics dashboard",
  type: "Client project",
  category: "Dashboard",
  role: "Developer at PT Sukses Sistem Nusantara (EstontInc), with a project lead",
  period: "Mar 2025",
  problem:
    "The team needed to see user growth, AI usage and subscription-plan changes in one place.",
  solution:
    "5+ charts of user growth and AI usage logs, including a plan-migration chart whose calculation logic I designed.",
  result: "Custom metric logic, not just charts",
  stack: "React, ApexCharts",
  cover: "placeholder",
  decisions: [
    {
      title: "Infer the plan from the amount paid",
      role: "My call (price ranges from the lead)",
      context:
        'The chart had to show monthly→yearly, yearly→monthly and "stayed" transitions, but the transactions table had no plan column.',
      options: [
        {
          text: "Add a plan column and backfill history by hand",
          chosen: false,
        },
        {
          text: "Classify each transaction by its amount range (monthly vs yearly)",
          chosen: true,
        },
      ],
      reason:
        "It works on existing data immediately. I explained the logic in a screen recording before it went to production.",
    },
    {
      title: 'Count "stayed" only on renewal',
      role: "My call",
      context:
        'The lead asked: if someone pays monthly four months in a row, does month one count as "stayed"?',
      options: [
        {
          text: 'Count every monthly payment as "stayed monthly"',
          chosen: false,
        },
        {
          text: 'Count "stayed" only when the previous period was the same plan',
          chosen: true,
        },
      ],
      reason:
        "Month one is a new subscriber, not a retained one. Counting it would inflate retention.",
    },
    {
      title: "Compare full calendar months, not day counts",
      role: "Lead's call; I had proposed day counts",
      context:
        "Filtering by date made the previous-period number jump from 4 to 27, because February only has 28 days.",
      options: [
        {
          text: "Compare periods by number of days (my proposal)",
          chosen: false,
        },
        {
          text: "Check whether the selected range is a full calendar month",
          chosen: true,
        },
      ],
      reason:
        "Users think in months, not days. A number that shifts with month length looks like a bug to them.",
    },
  ],
  smallerCalls: [
    "Error alerts go to Discord only on failures. Read requests stopped posting, so the channel stays readable.",
  ],
};
