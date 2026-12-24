import type { Project } from "@/types/project";

export const warehouseInventory: Project = {
  title: "Stock across several warehouses that must always match",
  slug: "multi-warehouse-inventory-system",
  card: {
    problem:
      "Goods were spread across several warehouses, and the counts had to stay correct every time something came in, went out, or moved.",
    solution:
      "A stock system with 9 modules, including stock adjustments and PDF reports. Stock counts change together with every movement of goods.",
    result: "Used every day since January 2024.",
  },
  type: "Client project",
  category: "Web app",
  role: "Solo developer for PT Eleanor Project Global Indonesia (Eleanor Farm), working directly with the owner",
  period: "Jan 2024 – Oct 2024, maintained since",
  problem:
    "Stock was spread across several warehouses and had to stay correct after every movement.",
  solution:
    "9 modules including stock adjustments and PDF reports; stock balance updated by MySQL triggers in the same transaction.",
  result: "In daily production use since January 2024",
  stack: "PHP, MySQL triggers, PDF reports",
  link: "gudangeleanor.com",
  cover: "/img/gudang-eleanor2.webp",
  gallery: ["/img/gudang-eleanor.webp"],
  decisions: [
    {
      title: "Separate product data from per-warehouse stock",
      role: "My call",
      context:
        "Two complaints had the same root cause. Editing a product's price set its stock to zero. After warehouses were added, some SKUs stopped decreasing when goods left. Product details and stock lived in one record and were edited through one form, and a single stock column can't describe several warehouses.",
      options: [
        {
          text: "Patch each bug in the form",
          chosen: false,
        },
        {
          text: "Split the data: a products table (SKU, name, description, price) and a warehouse-stock table (SKU, warehouse ID, quantity)",
          chosen: true,
        },
      ],
      reason:
        "Stock belongs to a product-and-warehouse pair, not to a product. I did patch the price bug first because it was urgent, but patching wouldn't make multi-warehouse work. The owner was worried about losing data, so I backed up before migrating and checked that the full in/out history survived.",
    },
    {
      title: "Keep the stock balance in the database, not in application code",
      role: "My call",
      context:
        "Every in, out and adjustment has to change the balance, and the balance must never drift from the movement history.",
      options: [
        {
          text: "Update the balance in each controller that records a movement",
          chosen: false,
        },
        {
          text: "MySQL triggers that update the balance in the same transaction as the movement",
          chosen: true,
        },
      ],
      reason:
        'A trigger can\'t be skipped by a forgotten line in a new feature. When I later added "deleting an outbound transaction returns the stock", the balance stayed correct without touching every code path.',
    },
  ],
  smallerCalls: [
    "Cost price and margin are visible to the super admin only. Staff don't need them, and the owner didn't want them shared.",
    "Prices are the same in every warehouse, so the product page shows one price and lists which warehouses have the item.",
    "Prices changed from decimal to integer. Rupiah has no cents, and the decimals confused staff.",
    "Movement notifications go to Telegram, with stock-in and stock-out sent as separate messages so they're easy to scan.",
  ],
  lesson:
    "I'd separate product and stock from version one. The price bug reached real data, and stock that had already been zeroed had to be re-entered by hand.",
};
