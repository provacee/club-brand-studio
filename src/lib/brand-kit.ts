// El brand kit és sempre el del CE Europa. S'importa des de la config central.
export { BRAND_KIT as brandKit, COLORS, LOGOS, FONTS } from "@/config/club"

import { BRAND_KIT, COLORS } from "@/config/club"
import type { BrandKit, TemplateSlot } from "@/types"

// CSS custom properties injectades al canvas/preview
export function brandKitToCSSVars(kit: BrandKit): Record<string, string> {
  return {
    "--brand-primary": kit.primaryColor,
    "--brand-secondary": kit.secondaryColor,
    "--brand-accent": kit.accentColor ?? kit.primaryColor,
    "--brand-font-primary": kit.primaryFont,
    "--brand-font-secondary": kit.secondaryFont ?? kit.primaryFont,
    "--brand-weight-heading": kit.headingWeight,
    "--brand-weight-body": kit.bodyWeight,
  }
}

// Resol un source com "brand_kit.primaryColor" contra el brand kit del club
export function resolveSlotSource(source: string): string | undefined {
  const [, key] = source.split(".")
  if (!key) return undefined
  return (BRAND_KIT as unknown as Record<string, unknown>)[key] as string | undefined
}

// Retorna el valor efectiu d'un slot
export function resolveSlotValue(
  slot: TemplateSlot,
  content: Record<string, string | boolean | null>
): string | boolean | null | undefined {
  if (slot.editable) return content[slot.id] ?? null
  if (slot.source) return resolveSlotSource(slot.source)
  return null
}
