import type { ComponentType } from "react";
import AutodeskMarketplacePreview from "./AutodeskMarketplacePreview";
import {
  AglintRecruitingPreview,
  CoolerPowerBuilderPreview,
  DrawkitMarketplacePreview,
  PluralsightAnalyticsPreview,
  RykiCryptoPreview,
  ShopgroSeoPreview,
  type AppPreviewProps,
} from "./ProjectAppPreviews";
import type { ProjectPreview } from "./utils";

export const PROJECT_PREVIEW_COMPONENTS: Record<
  ProjectPreview,
  ComponentType<AppPreviewProps>
> = {
  "autodesk-marketplace": AutodeskMarketplacePreview,
  "pluralsight-analytics": PluralsightAnalyticsPreview,
  "aglint-recruiting": AglintRecruitingPreview,
  "drawkit-marketplace": DrawkitMarketplacePreview,
  "ryki-crypto": RykiCryptoPreview,
  "shopgro-seo": ShopgroSeoPreview,
  "coolerpower-builder": CoolerPowerBuilderPreview,
};

/** Preview panes with light UI chrome (device well uses zinc-100). */
export const LIGHT_PROJECT_PREVIEWS: ProjectPreview[] = [
  "autodesk-marketplace",
  "drawkit-marketplace",
  "shopgro-seo",
  "coolerpower-builder",
];

export function isLightProjectPreview(preview?: ProjectPreview): boolean {
  return Boolean(preview && LIGHT_PROJECT_PREVIEWS.includes(preview));
}