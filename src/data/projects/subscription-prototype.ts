import type { Project } from "@/types/project";

export const subscriptionPrototype: Project = {
  title: "Subscription billing prototype with Lemon Squeezy",
  type: "Research prototype",
  category: "Web app",
  role: "Developer at PT Sukses Sistem Nusantara (EstontInc); the lead asked the question, I built the prototype",
  period: "Nov 2024",
  problem:
    "If Lemon Squeezy handles payments, how can buyers see or cancel their subscription when we don't hold their credentials?",
  solution:
    "A working prototype: products listed from the API, checkout on Lemon Squeezy's page, and purchase history looked up by email, with no password.",
  result:
    "Question answered with a running prototype, and a free-access loophole caught before it reached a real product",
  stack: "Next.js, Lemon Squeezy API",
  cover: "none",
  decisions: [
    {
      title: "Changing a status is not the same as charging",
      role: "My call, prompted by the lead's question",
      context:
        "My first cancel and resubscribe features only sent a PATCH that changed the subscription status. The lead tried it and asked why resubscribing after a cancellation didn't require payment. Only the status had changed; no new charge was created.",
      options: [
        {
          text: "Keep resubscribing through a status change: easy to build, but users could get the service without paying",
          chosen: false,
        },
        {
          text: "Remove resubscribe, so a cancelled user goes through a new checkout",
          chosen: true,
        },
      ],
      reason:
        "Every reactivation has to pass through payment, so the status in the app always matches a real charge.",
    },
  ],
  lesson:
    'For any action that involves money, I\'d write the test scenario from the billing side first ("was a new charge created?"), not only from the screen.',
};
