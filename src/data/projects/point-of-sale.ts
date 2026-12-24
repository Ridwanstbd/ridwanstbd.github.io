import type { Project } from "@/types/project";

export const pointOfSale: Project = {
  title: "A checkout that only needs one phone",
  slug: "point-of-sale-system-with-a-mobile-cashier-app",
  card: {
    problem:
      "Staff had different jobs, and cashiers needed to scan and print without a lot of equipment.",
    solution:
      "A phone cashier app with camera barcode scanning and Bluetooth receipt printing. Access is separated for 5 roles.",
    result: "One phone to scan, take payment, and print receipts.",
  },
  type: "Client project",
  category: "Mobile",
  role: "Solo developer for PT Eleanor Project Global Indonesia (Eleanor Farm & Shanie Hijab), working directly with the owner",
  period: "Mar 2024 – Oct 2026",
  problem:
    "The business needed a POS backend safe for different staff roles, and a phone cashier app that scans and prints.",
  solution:
    "REST API with JWT login for 5 roles, plus a React Native cashier app with camera barcode scanning and Bluetooth receipt printing.",
  result: "5 roles through one API · 1 phone handles scanning, checkout and printing",
  stack: "CodeIgniter 4, JWT, React Native",
  cover: "/img/kasir-eleanor.webp",
  decisions: [
    {
      title: "Fix how receipts print, not which printer prints them",
      role: "My call",
      context:
        "The first version was a web cashier, and it printed fine on my laptop. Once it was deployed, the print button stopped working. The print library talked to the printer from the server. On localhost the server and printer were on the same machine, but a hosted server can't reach a printer sitting in the shop. The owner asked whether to buy a different printer (about IDR 1 million). Two smaller faults followed: the 58 mm driver printed receipts too long while the 80 mm driver cut them early, and totals were clipped because my code ignored the margin the printer adds.",
      options: [
        {
          text: 'Buy another printer that "supports web printing"',
          chosen: false,
        },
        {
          text: "Print through the browser, with the layout and margins matched to the paper width (first system)",
          chosen: true,
        },
        {
          text: "Native Android app paired directly with a Bluetooth printer (second system, 2026)",
          chosen: true,
        },
      ],
      reason:
        'The problem was architectural: who can reach the printer. The printer brand had nothing to do with it, so a new printer would have failed the same way. The owner replied: "Alhamdulillah, that saves the cost." I matched the receipt and the 40 × 30 mm barcode label to the printable area of each paper. For the second system I moved scanning and printing into a phone app, which removes the distance between server and printer entirely.',
    },
    {
      title: "Make barcodes fit the label instead of buying bigger labels",
      role: "My call",
      context:
        "Staff had already printed a large batch of labels when some stopped scanning. I checked on site with the admin. The first failure wasn't the labels at all: the system wasn't listing every item, so the printed labels could still be used. The later failures came from long SKUs with hyphens, which squeeze the bars too tight on a 58 mm label.",
      options: [
        {
          text: "Bigger labels, which means new paper and possibly a new printer",
          chosen: false,
        },
        {
          text: "Limit SKUs to under 10 characters with no hyphens",
          chosen: true,
        },
        {
          text: "Add manual SKU entry as a fallback when a scan fails",
          chosen: true,
        },
      ],
      reason:
        "The shorter format works on the hardware they already own. The manual fallback keeps checkout moving when a label is damaged, which the owner said happens often. The owner asked for that fallback, and I offered it as a small paid add-on.",
    },
    {
      title: "Sort the catalogue the way staff look for products",
      role: "My call",
      context:
        "Products looked shuffled: size M, then L, then M again. They were sorted by UUID, which is random, not by the order staff uploaded them.",
      options: [
        {
          text: "Sort by SKU",
          chosen: false,
        },
        {
          text: "Ask how the client names products, then sort by name with 25–50 products per page",
          chosen: true,
        },
      ],
      reason:
        "I asked before changing the sort, and it turned out that SKU order doesn't follow name order. Sorting by name keeps variants of the same model together.",
    },
    {
      title: "Share product images through an API, not a shared folder",
      role: "My call, prompted by the client's question",
      context:
        "The cashier ran on its own domain and needed product photos from the warehouse app. Both apps used the same database, but the images were files inside the warehouse app's folder. The cashier could read text and numbers, but not the files.",
      options: [
        {
          text: "Copy the image files into the cashier app",
          chosen: false,
        },
        {
          text: "Have the warehouse backend serve image URLs through an API",
          chosen: true,
        },
      ],
      reason:
        "One source of truth for images. A photo updated in the warehouse appears in the cashier without any syncing.",
    },
  ],
  lesson:
    "Before a client buys hardware, I'd test printing on the real hosting with a borrowed printer; here the printer was bought before I knew the library's limits. I'd also agree the SKU format with the client before the first label is printed and validate it in the input form, because this time the rule came after hundreds of labels.",
};
