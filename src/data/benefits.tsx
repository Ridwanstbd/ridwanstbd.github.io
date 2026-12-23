import type { ReactNode } from "react";
import { Highlight } from "@/components/atoms/Highlight";

export interface Benefit {
  title: string;
  paragraphs: ReactNode[];
}

export const benefits: Benefit[] = [
  {
    title: "You review pull requests, not excuses",
    paragraphs: [
      <>
        For 2+ years I&apos;ve worked remotely with every change going through a pull request and
        code review. On one e-commerce build, the work shipped through{" "}
        <Highlight>35 reviewed pull requests</Highlight>.
      </>,
      'You see progress in small, readable steps. No silent weeks, no surprise "big reveal" at the end.',
    ],
  },
  {
    title: "Systems that are still running years later",
    paragraphs: [
      <>
        A multi-warehouse inventory system I built has been in daily production use{" "}
        <Highlight>since January 2024</Highlight>. I put the stock calculation in MySQL triggers, so
        the balance updates in the same transaction as every movement.
      </>,
      "It can't be skipped by a forgotten line of code. That's the kind of decision that keeps your support inbox quiet.",
    ],
  },
  {
    title: "Hours of manual work cut to minutes",
    paragraphs: [
      <>
        For a marketing supervisor who checked affiliate activity by hand, I built an ROI dashboard
        with a courier API integration. Each check went from{" "}
        <Highlight>1 hour to 10 minutes (−83%)</Highlight>, with a usability score of{" "}
        <Highlight>91.35 (Excellent)</Highlight>.
      </>,
      "Your team gets their afternoons back, and you stop paying people to copy numbers between tabs.",
    ],
  },
  {
    title: "Day one with real users doesn't fall apart",
    paragraphs: [
      <>
        I test every module the way each user role will use it. On one project, that caught{" "}
        <Highlight>9 bugs</Highlight> before go-live.
      </>,
      "When your staff log in for the first time, things work. You don't spend launch week apologising.",
    ],
  },
  {
    title: "Hardware, mobile and the messy integrations",
    paragraphs: [
      "I've built a phone cashier app that scans barcodes and prints receipts on a Bluetooth printer, a padel app where recording starts from a physical button on the court, and WhatsApp OTP login with courier API tracking.",
      "The parts most developers avoid are the parts I've already shipped.",
    ],
  },
];
