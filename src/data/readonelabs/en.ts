import {
  AppWindow,
  Banknote,
  Boxes,
  Bug,
  CalendarClock,
  Clock,
  Code2,
  FileSpreadsheet,
  Globe,
  Handshake,
  KeyRound,
  LifeBuoy,
  MessageCircle,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Store,
  TrendingUp,
  UserX,
  Users,
} from "lucide-react";
import { company } from "./company";
import type { PageContent } from "./types";
import { withoutPeriod } from "./without-period";

export const en: PageContent = {
  metadata: {
    title: "Custom Business Systems & Apps | Readonelabs",
    shareTitle: "Let down by a developer before? Check me out first.",
    description:
      "I'm Ridwan. I build cashier, stock and business apps. You talk directly to me. Pay per stage, with a contract from a registered company.",
    locale: "en_US",
  },
  menu: { label: "Main menu", open: "Open menu", close: "Close menu" },
  navigation: [
    { href: "#keraguan", label: "Concerns" },
    { href: "#bukti", label: "Proof" },
    { href: "#karya", label: "Projects" },
    { href: "#layanan", label: "Services" },
    { href: "#legalitas", label: "Company" },
    { href: "#kontak", label: "Contact" },
  ],
  cta: "Tell me your problem",
  hero: {
    title: "Let down by a developer before? Check me out first.",
    subtitle:
      "I'm Ridwan. I build systems for businesses that have outgrown notebooks, Excel and chat. You talk directly to me, and your contract is with PT Arta Harsika Niaga, a company registered in Indonesia.",
    secondary: { href: "#bukti", label: "See my work" },
    photoCaption: "Ridwan Setio Budi, system builder at Readonelabs",
  },
  contractTitle: "What I put in the contract",
  contractPoints: [
    { icon: Banknote, text: "Try the result first, then pay for that stage" },
    { icon: Globe, text: "Domain, hosting and data in your name" },
    { icon: Code2, text: "I hand over the code and documentation" },
    {
      icon: Bug,
      text: company.warrantyDays
        ? `${company.warrantyDays} days of free bug fixes`
        : "A free bug-fix period",
    },
  ],
  identity: {
    label: "Company identity",
    note: "Written quotes and contracts in the company's name",
  },
  introduction: {
    title: "The person who answers your messages is the one who builds your system",
    paragraphs: [
      "I'm Ridwan Setio Budi, with a bachelor's degree in Informatics, living in Magetan, East Java, Indonesia. I've been building business systems since January 2024, and a client still uses one of them every day.",
      "I work alone. That means no salesperson promises you something and then passes it to someone else. I listen to what you tell me, I do the work, and I answer for it myself.",
    ],
    linkedin: "View my LinkedIn profile",
  },
  doubtsTitle: "Your doubts are fair. Here are my answers.",
  doubts: [
    {
      icon: UserX,
      accent: "rose",
      title: "What if you disappear after the deposit?",
      text: "I split the work into stages. You try the result of one stage first, then pay for it before the next one starts. Your money never gets far ahead of my work.",
    },
    {
      icon: CalendarClock,
      accent: "blue",
      title: "You work alone. What if you're sick or unavailable?",
      text: "I'll let you know as soon as I can, and we'll reschedule together. If I can't continue, you don't start from zero. The code, documentation and all access are already in your hands, so another developer can carry on.",
    },
    {
      icon: KeyRound,
      accent: "amber",
      title: "What if my domain and data are held hostage?",
      text: "Everything is in your name from day one. You're free to move to another developer at any time.",
    },
    {
      icon: TrendingUp,
      accent: "rose",
      title: "What if the cost balloons halfway through?",
      text: "The scope and price are written down before we start. I quote new requests separately, and only work on them after you agree.",
    },
    {
      icon: Users,
      accent: "blue",
      title: "What if my staff won't use it?",
      text: "I design the screens around the way they work, then they practise on their own tasks. To me, a system nobody uses is a failed system.",
    },
    {
      icon: ShieldCheck,
      accent: "emerald",
      title: "What if my business data leaks?",
      text: "I limit access by role, important changes are logged, and backups run regularly. I don't share your business story or your code.",
    },
    {
      icon: FileSpreadsheet,
      accent: "emerald",
      title: "What if it turns out I don't need a system yet?",
      text: "I'll tell you. If a tidy Excel file is still enough, that's what I'll recommend.",
    },
  ],
  whyNotAi: {
    title: "An app is about more than code",
    paragraphs: [
      "AI can make an app that looks finished in a day. I'm not against AI either. The problems only show up when the app is used for real: two cashiers sell the last item at the same time, staff open data they shouldn't see, or the internet drops in the middle of a transaction.",
      "AI writes what it's asked to write. My job is to think of what nobody remembered to ask for. That's why I use Spec-Driven Development (SDD): I write down the business rules, security and possible failures and agree on them with you first, and only then build the system.",
      "After that, I test the system under heavy use and read the code myself, including the parts AI helped with. I explain the pros and cons of each choice in plain language, and you help make the decision.",
    ],
    closing:
      "You're not just paying for code. You're paying for someone who thinks about what could go wrong before it costs your business.",
  },
  stepsTitle: "You pay after you've tried the result",
  steps: [
    {
      icon: MessageCircle,
      accent: "blue",
      title: "1. Talk",
      text: "You explain the problem. I ask questions and give my opinion. Free of charge.",
    },
    {
      icon: Handshake,
      accent: "blue",
      title: "2. Agree",
      text: "The scope, price, schedule and meaning of “done” are written into the contract.",
    },
    {
      icon: Rocket,
      accent: "emerald",
      title: "3. Try and pay",
      text: "When a stage is finished, you try it, then pay. Repeat until the last stage.",
    },
    {
      icon: LifeBuoy,
      accent: "emerald",
      title: "4. Use it",
      text: "I train your staff, hand over all access, and fix bugs during the warranty period.",
    },
  ],
  proof: {
    title: "My work gets used, not just shown off",
    note: "Results vary by business, depending on the data and how the system is used.",
    quote: "He is a very reliable person who never leaves a task half done.",
    quoteSource: "CTO of PT Sukses Sistem Nusantara, about Ridwan.",
  },
  proofs: [
    {
      icon: Boxes,
      accent: "blue",
      title: "Since January 2024",
      text: "A multi-warehouse stock system I built, with 9 modules, used by the client every day.",
    },
    {
      icon: Clock,
      accent: "emerald",
      title: "1 hour to 10 minutes",
      text: "A supervisor's time for one check of TikTok affiliate activity.",
    },
    {
      icon: Smartphone,
      accent: "amber",
      title: "1 phone, 3 jobs",
      text: "A cashier app that scans barcodes, processes payments and prints receipts.",
    },
  ],
  legality: {
    title: "Check the name and number yourself",
    intro:
      "I do the work, the company signs. Readonelabs is the system development service of PT Arta Harsika Niaga, a company registered in Indonesia, so it's clear who your contract is with.",
    companyName: "Company name",
    nib: "Business ID Number (NIB)",
    address: "Address",
    verifyBefore: "Verify it at",
    verifyAfter: ", Indonesia's official business licensing site.",
  },
  servicesTitle: "Which problem do you want to fix?",
  /** Isi `price` (mis. "From IDR 5 million") kalau harganya sudah ada. Yang kosong tidak tampil. */
  services: [
    {
      icon: Store,
      accent: "blue",
      title: "Cashier and warehouse records never match",
      text: "When an item sells at the till, warehouse stock updates too.",
      link: "Tell me about your till and stock",
      problem: "cashier",
      price: "",
    },
    {
      icon: FileSpreadsheet,
      accent: "emerald",
      title: "Overtime just to reconcile numbers",
      text: "Receipts, Excel and chats are recorded once, then the report is ready to open.",
      link: "Tell me about your manual reports",
      problem: "recap",
      price: "",
    },
    {
      icon: ShoppingBag,
      accent: "rose",
      title: "High sales, but fees eat the rest",
      text: "Your own online store for returning customers who already trust you.",
      link: "Tell me about your marketplace fees",
      problem: "marketplace",
      price: "",
    },
    {
      icon: CalendarClock,
      accent: "amber",
      title: "Arrived on time, marked as late",
      text: "Attendance is still saved when the internet is down, then reviewed by HR.",
      link: "Tell me about staff attendance",
      problem: "attendance",
      price: "",
    },
    {
      icon: AppWindow,
      accent: "blue",
      title: "Clients ask for a website, you send Instagram",
      text: "A company profile that's ready for big prospects to check.",
      link: "Tell me about your company profile",
      problem: "profile",
      price: "",
    },
  ],
  priceNote:
    "The final price depends on the number of locations, staff roles, and the data to be moved. I write down the details before work starts.",
  problems: {
    cashier: "Cashier and warehouse stock",
    recap: "Manual reports",
    marketplace: "Marketplace fees",
    attendance: "Staff attendance",
    profile: "Company profile",
    abandoned: "Abandoned by a developer",
    other: "Something else",
  },
  contact: {
    title: "Tell me your problem",
    text: "No technical terms needed. Write down what often goes wrong, who handles it, and what happens as a result. I'll reply myself, with follow-up questions and an honest opinion.",
    problem: "Main problem",
    business: "Type of business",
    businessExample: "Example: hardware store, 2 warehouses",
    story: "What keeps happening?",
    storyExample: "Example: cement stock is always off at the end of the month",
    send: "Send via WhatsApp",
    note: "Your message will open in WhatsApp. This page doesn't store your data.",
    message: ({ problem, business, story }) =>
      `Hello Ridwan. My problem: ${problem}. My business: ${withoutPeriod(business)}. What keeps happening: ${withoutPeriod(story)}.`,
  },
  footer: {
    byline: "by Ridwan Setio Budi",
    home: "Home",
    warning: "Please note:",
    warningText: "I don't build gambling apps, games that disguise gambling, or scam apps.",
  },
};
