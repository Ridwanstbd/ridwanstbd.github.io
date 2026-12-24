import { localizeProject } from "@/lib/localize-project";
import type { Lang } from "@/types/lang";
import type { LocalizedProject } from "@/types/project";
import { affiliateSystem } from "./affiliate-system";
import { analyticsDashboard } from "./analytics-dashboard";
import { attendanceDemo } from "./attendance-demo";
import { coursePlatformApi } from "./course-platform-api";
import { creativeVideoApp } from "./creative-video-app";
import { indonesian } from "./id";
import { laravelToGo } from "./laravel-to-go";
import { playStoreRelease } from "./play-store-release";
import { pointOfSale } from "./point-of-sale";
import { repairTickets } from "./repair-tickets";
import { serverSecurity } from "./server-security";
import { subscriptionPrototype } from "./subscription-prototype";
import { villageAdministration } from "./village-administration";
import { warehouseInventory } from "./warehouse-inventory";
import { whatsappConnection } from "./whatsapp-connection";
import { whatsappEcommerce } from "./whatsapp-ecommerce";
import { wordpressSync } from "./wordpress-sync";

/** Urutan di sini = urutan kartu di halaman. */
const originals = {
  warehouseInventory,
  pointOfSale,
  affiliateSystem,
  attendanceDemo,
  playStoreRelease,
  creativeVideoApp,
  whatsappEcommerce,
  repairTickets,
  coursePlatformApi,
  analyticsDashboard,
  serverSecurity,
  laravelToGo,
  wordpressSync,
  whatsappConnection,
  subscriptionPrototype,
  villageAdministration,
};

const names = Object.keys(originals) as (keyof typeof originals)[];

export const projects: Record<Lang, LocalizedProject[]> = {
  en: names.map((name) => localizeProject(originals[name])),
  id: names.map((name) => localizeProject(originals[name], indonesian[name])),
};
