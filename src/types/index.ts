// ─── Template Schema ──────────────────────────────────────────────────────────

export type SlotType = "text" | "image" | "color" | "boolean" | "select"

export interface TemplateSlot {
  id: string
  type: SlotType
  label: string
  editable: boolean
  required?: boolean
  maxLength?: number
  placeholder?: string
  aspectRatio?: string
  options?: { label: string; value: string }[]
  // Per a slots no editables, font de dades del brand kit del club
  source?: string // e.g. "brand_kit.primaryColor"
  x?: number
  y?: number
  width?: number
  height?: number
  fontSize?: number
  fontWeight?: string
  textAlign?: "left" | "center" | "right"
  color?: string
}

export interface TemplateSchema {
  slots: TemplateSlot[]
  background?: {
    type: "color" | "image" | "gradient"
    source?: string
    value?: string
  }
}

// ─── Brand Kit (sempre el del CE Europa, no editable per l'usuari) ────────────

export interface BrandKit {
  id: string
  organizationId: string
  primaryColor: string
  secondaryColor: string
  accentColor?: string | null
  extraColors: string[]
  primaryFont: string
  secondaryFont?: string | null
  headingWeight: string
  bodyWeight: string
  logoMain?: string | null
  logoSecondary?: string | null
  logoMonochrome?: string | null
  logoNegative?: string | null
  patternUrl?: string | null
}

// ─── Design ──────────────────────────────────────────────────────────────────

export type DesignContent = Record<string, string | boolean | null>

// ─── User ────────────────────────────────────────────────────────────────────

export type UserRole = "ADMIN" | "EDITOR" | "VIEWER"

export interface CurrentUser {
  id: string
  email: string
  name?: string | null
  avatarUrl?: string | null
  role: UserRole
}

// ─── AI ──────────────────────────────────────────────────────────────────────

export interface AIGenerateRequest {
  prompt: string
  templateSubtype: string
  slots: TemplateSlot[]
}

export interface AIGenerateResponse {
  content: DesignContent
  suggestions?: string[]
}
