import type { Project } from "@/types/project";
import { affiliateSystem } from "./affiliate-system";
import { analyticsDashboard } from "./analytics-dashboard";
import { coursePlatformApi } from "./course-platform-api";
import { creativeVideoApp } from "./creative-video-app";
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
export const projects: Project[] = [
  affiliateSystem,
  pointOfSale,
  warehouseInventory,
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
];
