import { generatePageMetadata } from "@/lib/seo";
import { BAHRAIN_HUB } from "./bahrain";
import { JORDAN_HUB } from "./jordan";
import { KUWAIT_HUB } from "./kuwait";
import { QATAR_HUB } from "./qatar";
import { UAE_HUB } from "./uae";
import type { HubPage } from "./types";

export const ALL_HUBS: HubPage[] = [BAHRAIN_HUB, QATAR_HUB, UAE_HUB, KUWAIT_HUB, JORDAN_HUB];

export const hubMetadata = (p: HubPage) =>
  generatePageMetadata({
    title: p.title,
    brandSuffix: false,
    description: p.meta,
    path: p.path,
    keywords: p.keywords,
    ogImage: p.ogImage,
    ogImageAlt: p.ogAlt,
  });

export { BAHRAIN_HUB, JORDAN_HUB, KUWAIT_HUB, QATAR_HUB, UAE_HUB };
