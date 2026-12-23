import type { Project } from "@/types/project";

export const whatsappEcommerce: Project = {
  title: "WhatsApp-based e-commerce",
  type: "Client project",
  category: "Web app",
  role: "Solo developer for PT Eleanor Project Global Indonesia (Eleanor Farm), working directly with the owner",
  period: "Jun 2024 – Oct 2025",
  problem:
    "Selling through chat meant shipping costs, waybills and vouchers were handled manually.",
  solution:
    "WhatsApp OTP login, JNE courier API for shipping cost, waybills and tracking, QR vouchers, Docker deployment.",
  result: "Delivered through 35 reviewed pull requests",
  stack: "Laravel 11, Docker, JNE API",
  link: "eleanorfarm.com",
  demoUrl: "https://eleanorfarm.com",
  cover: "placeholder",
  decisions: [
    {
      title: "Report an integration limit before building around it",
      role: "My call",
      context:
        "The owner wanted a third-party order form plugged into the shop's cart. When I checked, that service only supports one form per product on a landing page. It can't take a multi-item cart.",
      options: [
        {
          text: "Force it in and ship a cart that half works",
          chosen: false,
        },
        {
          text: "Tell the owner before building, and keep our own cart with WhatsApp checkout and a CS rotator",
          chosen: true,
        },
      ],
      reason:
        'A half-working checkout loses orders silently. Saying "this tool can\'t do it" up front costs one message.',
    },
  ],
  smallerCalls: [
    "Products per page went from 24 to 8 on mobile, so customers reach the testimonials without endless scrolling.",
  ],
};
