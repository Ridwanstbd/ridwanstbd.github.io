import type { ReactNode } from "react";
import { FillIn } from "@/components/atoms/FillIn";
import { site } from "./site";

export interface Faq {
  question: string;
  answer: ReactNode[];
}

export const faqs: Faq[] = [
  {
    question: "What if the result isn't what we agreed? Is there a guarantee or refund?",
    // GANTI: isi kebijakan garansi/refund dan cara klaim asli
    answer: [<FillIn key="todo">[ISI: Guarantee / refund policy &amp; how to claim]</FillIn>],
  },
  {
    question: "How long does a project take, and how does it work?",
    // GANTI: isi proses dan durasi pengerjaan asli
    answer: [
      <FillIn key="todo">[ISI: Process &amp; timeline]</FillIn>,
      'I always start from your workflow and write down what "done" means before building anything.',
    ],
  },
  {
    question: "You're in Indonesia. How do time zones and communication work?",
    answer: [
      "I'm on GMT+7, which overlaps with business hours in Asia and Australia. I've worked remotely for 2+ years, with every change going through pull requests and code review.",
    ],
  },
  {
    question: "How much does it cost, and how do I pay?",
    answer: [
      `My rate is ${site.price}.`,
      "I follow the payment setup that works for you: hourly, a monthly contract, milestone payments, or a fixed price per project. We agree on it in writing before work starts.",
      "Transfer methods: Wise, PayPal, or another method that works for you.",
    ],
  },
  {
    question: "Will our code stay confidential?",
    answer: [
      "Yes. Client source code stays private. Code samples in my portfolio are short illustrative rewrites of the pattern, never client code.",
    ],
  },
  {
    question: "Can someone else maintain the system after you?",
    answer: [
      "That's the goal. I hand over API collections, clear commits and documentation, so another developer can pick up the work.",
    ],
  },
];
