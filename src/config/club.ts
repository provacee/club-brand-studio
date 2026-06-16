// ─── Configuració fixa del Club Esportiu Europa ──────────────────────────────
// Tots els recursos visuals de l'aplicació provenen d'aquí.
// Els logos i fonts es carreguen des de /public/brand/

export const CLUB = {
  name: "Club Esportiu Europa",
  shortName: "CE Europa",
  founded: 1907,
  city: "Barcelona",
  country: "Catalunya",
} as const

// ─── Colors corporatius ───────────────────────────────────────────────────────

export const COLORS = {
  primary: "#003380",      // Blau nit
  secondary: "#FFFFFF",    // Blanc
  accent: "#C8A84B",       // Or
  dark: "#001A40",         // Blau fosc (ombres, fons alt contrast)
  light: "#E8EEF8",        // Blau clar (fons suaus)
  text: "#1A1A1A",
  textMuted: "#6B7280",
} as const

// ─── Logos ────────────────────────────────────────────────────────────────────
// Fitxers a /public/brand/logos/

export const LOGOS = {
  escutPrincipal:   "/brand/logos/escut-principal.svg",
  escutMonocromBlau:"/brand/logos/escut-monocrom-blau.svg",
  escutMonocromBlanc:"/brand/logos/escut-monocrom-blanc.svg",
  logotipHoritzontal:"/brand/logos/logotip-horitzontal.svg",
  logotipVertical:  "/brand/logos/logotip-vertical.svg",
} as const

// ─── Tipografies ──────────────────────────────────────────────────────────────
// Fonts locals a /public/brand/fonts/
// Registrades a src/app/layout.tsx via next/font/local

export const FONTS = {
  heading: {
    family: "Escapulada",
    weights: ["400"],
    cssVariable: "--font-heading",
  },
  body: {
    family: "General Sans",
    weights: ["400", "500", "600", "700"],
    cssVariable: "--font-body",
  },
} as const

// ─── BrandKit derivat (compatible amb el tipus BrandKit de types/index.ts) ────

export const BRAND_KIT = {
  id: "ce-europa",
  organizationId: "ce-europa",
  primaryColor: COLORS.primary,
  secondaryColor: COLORS.secondary,
  accentColor: COLORS.accent,
  extraColors: [COLORS.dark, COLORS.light],
  primaryFont: FONTS.heading.family,
  secondaryFont: FONTS.body.family,
  headingWeight: "700",
  bodyWeight: "400",
  logoMain: LOGOS.escutPrincipal,
  logoSecondary: LOGOS.logotipHoritzontal,
  logoMonochrome: LOGOS.escutMonocromBlau,
  logoNegative: LOGOS.escutMonocromBlanc,
  patternUrl: null,
} as const
