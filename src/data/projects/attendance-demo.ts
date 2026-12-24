import type { Project } from "@/types/project";

export const attendanceDemo: Project = {
  title: "Attendance that keeps working when the internet is down",
  slug: "hadirpasti-an-attendance-demo-that-keeps-working-when-the-internet-is-down",
  card: {
    problem:
      "An employee arrives on time, but the app fails. They're marked late and their pay is cut.",
    solution:
      "A demo you can try yourself, as an employee and as HR. The screens are in Indonesian.",
    result: "",
  },
  type: "Demo project",
  category: "Web app",
  role: "Product designer and developer, with AI assistance",
  period: "Dec 2026",
  problem:
    "Your employee arrives on time, but the attendance app fails. They're marked late, their pay is cut, and HR has to deal with the complaint. Employees often describe this in public reviews of Indonesian HR apps.",
  solution:
    "A demo you can try yourself, as the employee and as HR. See what happens when the internet drops, the location reading is wrong, or the system goes down on payday. The problems are simulated, and the screens are in Indonesian.",
  result: "Try it now on your phone or laptop, with no sign-up or install",
  stack: "HTML, CSS, JavaScript without a framework, localStorage, Cloudflare Pages",
  demoUrl: "https://demo-hadirpasti.pages.dev",
  cover: "/img/sampul-hadirpasti.webp",
  coverAlt:
    'The HadirPasti demo showing an employee\'s phone and the HR screen side by side, with one clock-in marked "Perlu ditinjau" (needs review)',
  decisions: [
    {
      title: "Make the demo open instantly, with no account",
      role: "My call",
      context:
        "A business owner should be able to try the demo at any time, without booking a call or waiting for someone to guide them. It also shouldn't cost money every month just to stay online.",
      options: [
        {
          text: "Build it like a full application, with a central database (React and Supabase)",
          chosen: false,
        },
        {
          text: "Build one page that keeps the sample data on each visitor's own device",
          chosen: true,
        },
      ],
      reason:
        "You click the link and start. Whatever you try doesn't affect other visitors. The trade-off is that two devices can't share data, so the employee's phone and the HR screen appear on the same page.",
    },
    {
      title: "Don't punish employees when the phone gets their location wrong",
      role: "My call",
      context:
        "A phone can show an employee as far from the workplace even when they're already there. If the system is too strict, honest employees lose out. If it's too loose, HR can't tell which records to check.",
      options: [
        {
          text: "Reject every clock-in that appears too far away",
          chosen: false,
        },
        {
          text: "Accept every clock-in without checking",
          chosen: false,
        },
        {
          text: 'Accept it, but mark it "needs review" for HR',
          chosen: true,
        },
      ],
      reason:
        "The employee's clock-in is still recorded, and the final decision stays with HR, not the machine. The trade-off is that HR has a few more records to check.",
    },
  ],
  smallerCalls: [
    "You can download a sample payroll file that opens in Excel and a sample payslip in PDF. All names, times and salaries are made up.",
    "This is a demo, not a finished product. It doesn't connect separate devices, recognise faces, or calculate income tax (PPh 21) and social security (BPJS) yet.",
  ],
};
