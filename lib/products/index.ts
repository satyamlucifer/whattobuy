import { ProductTypeConfig, ProductCategory, CATEGORY_LABELS } from './types';

import { mobileConfig } from './configs/mobile';
import { laptopConfig } from './configs/laptop';
import { tabletConfig } from './configs/tablet';
import { smartwatchConfig } from './configs/smartwatch';
import { earbudsConfig } from './configs/earbuds';
import { headphonesConfig } from './configs/headphones';
import { tvConfig } from './configs/tv';
import { monitorConfig } from './configs/monitor';
import { keyboardConfig } from './configs/keyboard';
import { mouseConfig } from './configs/mouse';
import { speakerConfig } from './configs/speaker';
import { soundbarConfig } from './configs/soundbar';
import { cameraConfig } from './configs/camera';
import { refrigeratorConfig } from './configs/refrigerator';
import { washingMachineConfig } from './configs/washing-machine';
import { acConfig } from './configs/air-conditioner';
import { microwaveConfig } from './configs/microwave';
import { dishwasherConfig } from './configs/dishwasher';
import { airPurifierConfig } from './configs/air-purifier';
import { vacuumConfig } from './configs/vacuum';
import { routerConfig } from './configs/router';
import { printerConfig } from './configs/printer';
import { extraProductConfigs } from './configs/more-electronics';

const ALL: ProductTypeConfig[] = [
  mobileConfig, laptopConfig, tabletConfig, smartwatchConfig, earbudsConfig, headphonesConfig,
  tvConfig, monitorConfig, keyboardConfig, mouseConfig, speakerConfig, soundbarConfig,
  cameraConfig, refrigeratorConfig, washingMachineConfig, acConfig, microwaveConfig,
  dishwasherConfig, airPurifierConfig, vacuumConfig, routerConfig, printerConfig,
  ...extraProductConfigs,
];

export const PRODUCT_TYPES: Record<string, ProductTypeConfig> = Object.fromEntries(
  ALL.map((p) => [p.id, p])
);

export const DEFAULT_PRODUCT_TYPE = 'mobile';

export function getProductType(id?: string): ProductTypeConfig {
  const key = (id || DEFAULT_PRODUCT_TYPE).toLowerCase();
  const cfg = PRODUCT_TYPES[key];
  if (!cfg) throw new Error(`Unknown product type: "${id}". Available: ${Object.keys(PRODUCT_TYPES).join(', ')}`);
  return cfg;
}

export function listProductTypes(): ProductTypeConfig[] {
  return ALL;
}

export function productsByCategory(): { category: ProductCategory; label: string; products: ProductTypeConfig[] }[] {
  const grouped = new Map<ProductCategory, ProductTypeConfig[]>();
  for (const p of ALL) {
    const arr = grouped.get(p.category) ?? [];
    arr.push(p);
    grouped.set(p.category, arr);
  }
  return Array.from(grouped.entries()).map(([cat, products]) => ({
    category: cat,
    label: CATEGORY_LABELS[cat],
    products,
  }));
}

export { CATEGORY_LABELS };
export type { ProductTypeConfig, ProductInput, ProductRecommendation, LocaleLite, EditorPick, FAQ, NavItem, ProductCategory } from './types';
