// ─── Sistema de diapositives CE Europa ───────────────────────────────────────
// Dimensions estàndard 16:9 · 1280×720

export type SlideLayout =
  | "cover"
  | "section"
  | "title-content"
  | "title-content-image"
  | "two-images"
  | "full-image"
  | "big-quote"
  | "quote-image"
  | "image-text-split"
  | "closing"

export interface TextStyle {
  fontSize?: number
  fontWeight?: number
  color?: string
}

export interface FreeElement {
  id: string
  type: "text" | "image" | "shape"
  x: number
  y: number
  width: number
  height: number
  text?: string
  src?: string
  shapeColor?: string
  style?: TextStyle
}

export interface SlideField {
  id: string
  label: string
  placeholder: string
  multiline?: boolean
  maxLength?: number
}

export interface SlideDef {
  layout: SlideLayout
  name: string
  description: string
  fields: SlideField[]
  defaultContent: Record<string, string>
}

export const SLIDE_BLUE  = "#0a2ea0"
export const SLIDE_WHITE = "#ffffff"
export const SLIDE_BLACK = "#0a0a14"
export const SLIDE_GRAY  = "#7a7a7a"

export const SLIDE_DEFS: SlideDef[] = [
  {
    layout: "cover",
    name: "Portada",
    description: "Fons blau amb textura, títol gran a dalt a l'esquerra",
    fields: [
      { id: "title",     label: "Títol",     placeholder: "Títol de la presentació", maxLength: 70 },
      { id: "monthYear", label: "Mes i any",  placeholder: "MES, 2026",               maxLength: 20 },
    ],
    defaultContent: {
      title:     "Títol de la presentació",
      monthYear: "MES, 2026",
    },
  },
  {
    layout: "section",
    name: "Diapositiva de secció",
    description: "Número de secció gran + títol — el nom es propaga a les diapositives següents",
    fields: [
      { id: "title", label: "Nom de la secció", placeholder: "Nom secció", maxLength: 40 },
    ],
    defaultContent: {
      title: "Nom secció",
    },
  },
  {
    layout: "title-content",
    name: "Títol i contingut",
    description: "Capçalera + títol blau + cos de text",
    fields: [
      { id: "title",   label: "Títol",     placeholder: "Títol diapositiva", maxLength: 70 },
      { id: "content", label: "Contingut", placeholder: "Text de la diapositiva", multiline: true, maxLength: 400 },
    ],
    defaultContent: {
      title:   "Títol diapositiva",
      content: "Text de la diapositiva",
    },
  },
  {
    layout: "title-content-image",
    name: "Títol, text i imatge",
    description: "Capçalera + títol + text + una imatge",
    fields: [
      { id: "title",   label: "Títol",     placeholder: "Títol diapositiva", maxLength: 70 },
      { id: "content", label: "Contingut", placeholder: "Text de la diapositiva", multiline: true, maxLength: 300 },
    ],
    defaultContent: {
      title:   "Títol diapositiva",
      content: "Text de la diapositiva",
    },
  },
  {
    layout: "two-images",
    name: "Dues imatges",
    description: "Capçalera + títol + dues imatges costat a costat",
    fields: [
      { id: "title", label: "Títol", placeholder: "Títol diapositiva", maxLength: 70 },
    ],
    defaultContent: {
      title: "Títol diapositiva",
    },
  },
  {
    layout: "full-image",
    name: "Imatge gran",
    description: "Capçalera + una imatge a pantalla completa",
    fields: [],
    defaultContent: {},
  },
  {
    layout: "big-quote",
    name: "Text destacat",
    description: "Capçalera + frase gran en blau",
    fields: [
      { id: "text", label: "Text destacat", placeholder: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida.", multiline: true, maxLength: 400 },
    ],
    defaultContent: {
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida.",
    },
  },
  {
    layout: "quote-image",
    name: "Text sobre imatge",
    description: "Imatge de fons a pantalla completa + text destacat blanc centrat",
    fields: [
      { id: "text", label: "Text destacat", placeholder: "Text destacat o alguna frase que es vulgui destacar sobre una imatge.", multiline: true, maxLength: 250 },
    ],
    defaultContent: {
      text: "Text destacat o alguna frase que es vulgui destacar sobre una imatge.",
    },
  },
  {
    layout: "image-text-split",
    name: "Imatge i text",
    description: "Capçalera + text a l'esquerra + imatge a la dreta",
    fields: [
      { id: "title",   label: "Títol",     placeholder: "Títol diapositiva", maxLength: 60 },
      { id: "content", label: "Contingut", placeholder: "Text de la diapositiva", multiline: true, maxLength: 250 },
    ],
    defaultContent: {
      title:   "Títol diapositiva",
      content: "Text de la diapositiva",
    },
  },
  {
    layout: "closing",
    name: "Tancament",
    description: "Fons blau amb textura, escut i wordmark centrats",
    fields: [],
    defaultContent: {},
  },
]
