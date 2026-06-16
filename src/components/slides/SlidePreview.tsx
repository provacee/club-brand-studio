"use client"

import { useRef, type CSSProperties } from "react"
import type { SlideLayout, TextStyle, FreeElement } from "@/lib/templates/presentations"
import { SLIDE_BLUE, SLIDE_WHITE, SLIDE_BLACK, SLIDE_GRAY } from "@/lib/templates/presentations"

// ─── Dimensions canòniques ────────────────────────────────────────────────────
const W = 1280
const H = 720

const FD  = "var(--font-heading, 'Escapulada', sans-serif)"
const FDI = "var(--font-heading-inline, 'Escapulada', sans-serif)"
const FB  = "var(--font-body, 'General Sans', sans-serif)"
const FBSemi = "var(--font-body, 'General Sans', sans-serif)"

// ─── Textura d'ones pel fons blau (portada / secció / tancament) ─────────────
const WAVE_SVG = `<svg xmlns='http://www.w3.org/2000/svg' width='42' height='30'><path d='M0 15 Q5.5 5 11 15 T22 15 T33 15 T44 15' stroke='rgba(255,255,255,0.06)' stroke-width='2.5' fill='none'/><path d='M0 23 Q5.5 13 11 23 T22 23 T33 23 T44 23' stroke='rgba(255,255,255,0.04)' stroke-width='2.5' fill='none'/></svg>`
const WAVE_BG: CSSProperties = {
  backgroundColor: SLIDE_BLUE,
  backgroundImage: [
    "radial-gradient(ellipse 75% 65% at 32% 38%, rgba(50,95,210,.45), rgba(3,15,60,.3))",
    `url("data:image/svg+xml,${encodeURIComponent(WAVE_SVG)}")`,
  ].join(", "),
  backgroundRepeat: "no-repeat, repeat",
  backgroundSize: "100% 100%, 42px 30px",
}

// ─── Context d'edició compartit per tots els layouts ─────────────────────────

export interface EditCtx {
  editable?: boolean
  styles?: Record<string, TextStyle>
  images?: Record<string, string>
  selectedField?: string | null
  onEditField?: (id: string, value: string) => void
  onSelectField?: (id: string | null) => void
  onPickImage?: (id: string) => void
  elements?: FreeElement[]
  selectedElementId?: string | null
  onSelectElement?: (id: string | null) => void
  onUpdateElement?: (id: string, patch: Partial<FreeElement>) => void
  onDeleteElement?: (id: string) => void
  /** Nom de la secció vigent (de la darrera diapositiva de secció anterior) */
  sectionName?: string
  /** Mes i any, definit a la portada i propagat a totes les diapositives */
  monthYear?: string
  /** Número de secció (1, 2, 3…) per a les diapositives de tipus "section" */
  sectionNumber?: number
}

interface LayoutProps {
  c: Record<string, string>
  ctx: EditCtx
}

// ─── Camp de text editable ────────────────────────────────────────────────────

function Field({ id, value, placeholder, base, ctx }: {
  id: string
  value: string
  placeholder: string
  base: CSSProperties
  ctx: EditCtx
}) {
  const style: CSSProperties = { ...base, ...(ctx.styles?.[id] ?? {}) }

  if (!ctx.editable) {
    return <div style={style}>{value || placeholder}</div>
  }

  const selected = ctx.selectedField === id
  return (
    <div
      style={{
        ...style,
        outline: selected ? "2px solid #0a2ea0" : "none",
        outlineOffset: 6,
        cursor: "text",
        borderRadius: 2,
        minHeight: "1.2em",
      }}
      contentEditable
      suppressContentEditableWarning
      onClick={(e) => { e.stopPropagation(); ctx.onSelectField?.(id) }}
      onBlur={(e) => ctx.onEditField?.(id, e.currentTarget.textContent ?? "")}
    >
      {value || placeholder}
    </div>
  )
}

// ─── Zona grisa substituible per imatge ───────────────────────────────────────

function ImageSlot({ id, ctx, style, children }: {
  id: string
  ctx: EditCtx
  style: CSSProperties
  children?: React.ReactNode
}) {
  const src = ctx.images?.[id]
  return (
    <div
      style={{
        ...style,
        background: src ? undefined : SLIDE_GRAY,
        ...(src ? { backgroundImage: `url(${src})`, backgroundSize: "cover", backgroundPosition: "center" } : {}),
        cursor: ctx.editable ? "pointer" : "default",
      }}
      onClick={(e) => { if (ctx.editable) { e.stopPropagation(); ctx.onPickImage?.(id) } }}
    >
      {!src && children}
    </div>
  )
}

// ─── Capçalera fixa (CE EUROPA · NOM SECCIÓ · MES, ANY) ──────────────────────

function Header({ ctx, light = false }: { ctx: EditCtx; light?: boolean }) {
  const color = light ? SLIDE_WHITE : SLIDE_BLUE
  const mutedColor = light ? "rgba(255,255,255,.7)" : "rgba(10,10,20,.4)"
  return (
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 76, display: "flex", alignItems: "center", justifyContent: "space-between", paddingInline: 64, zIndex: 2 }}>
      <span style={{ fontFamily: FBSemi, fontWeight: 600, fontSize: 15, color, letterSpacing: ".03em", textTransform: "uppercase" }}>CE EUROPA</span>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <span style={{ fontFamily: FBSemi, fontWeight: 600, fontSize: 15, color, letterSpacing: ".03em", textTransform: "uppercase" }}>{ctx.sectionName || "NOM SECCIÓ"}</span>
        <span style={{ fontFamily: FB, fontSize: 14, color: mutedColor, textTransform: "uppercase" }}>{ctx.monthYear || "MES, 2026"}</span>
      </div>
    </div>
  )
}

// ─── Shared sub-components ───────────────────────────────────────────────────

function Shield({ size = 80, style }: { size?: number; style?: CSSProperties }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/brand/logos/escut-principal.png"
      alt="CE Europa"
      width={size}
      height={size}
      style={{ objectFit: "contain", display: "block", ...style }}
    />
  )
}

// ─── Layouts ─────────────────────────────────────────────────────────────────

function Cover({ c, ctx }: LayoutProps) {
  return (
    <div style={{ width: W, height: H, ...WAVE_BG, position: "relative", padding: "72px 80px" }}>
      <Field id="title" value={c.title} placeholder="Títol de la presentació" ctx={ctx}
        base={{ fontFamily: FD, fontSize: 64, color: SLIDE_WHITE, lineHeight: 1.05, letterSpacing: ".01em", maxWidth: 760 }} />

      <div style={{ position: "absolute", bottom: 48, left: 80, display: "flex", alignItems: "baseline", gap: 24 }}>
        <span style={{ fontFamily: FBSemi, fontWeight: 600, fontSize: 15, color: SLIDE_WHITE, letterSpacing: ".03em", textTransform: "uppercase" }}>CE EUROPA</span>
        <Field id="monthYear" value={c.monthYear} placeholder="MES, 2026" ctx={ctx}
          base={{ fontFamily: FB, fontSize: 14, color: "rgba(255,255,255,.6)", textTransform: "uppercase" }} />
      </div>

      <Shield size={92} style={{ position: "absolute", bottom: 40, right: 64 }} />
    </div>
  )
}

function Section({ c, ctx }: LayoutProps) {
  const autoNumber = String(ctx.sectionNumber ?? 1).padStart(2, "0")
  return (
    <div style={{ width: W, height: H, ...WAVE_BG, position: "relative", padding: "48px 64px" }}>
      <Shield size={44} />

      <Field id="number" value={c.number} placeholder={autoNumber} ctx={ctx}
        base={{ position: "absolute", top: 56, right: 64, fontFamily: FDI, fontSize: 110, color: SLIDE_WHITE, lineHeight: 1 }} />

      <Field id="title" value={c.title} placeholder="Nom secció" ctx={ctx}
        base={{ position: "absolute", bottom: 56, left: 64, fontFamily: FD, fontSize: 56, color: SLIDE_WHITE, lineHeight: 1.05, maxWidth: 600 }} />

      <span style={{ position: "absolute", bottom: 60, right: 64, fontFamily: FB, fontSize: 14, color: "rgba(255,255,255,.6)", textTransform: "uppercase" }}>
        {ctx.monthYear || "MES, 2026"}
      </span>
    </div>
  )
}

function TitleContent({ c, ctx }: LayoutProps) {
  return (
    <div style={{ width: W, height: H, background: SLIDE_WHITE, position: "relative" }}>
      <Header ctx={ctx} />
      <div style={{ position: "absolute", top: 140, left: 64, right: 64 }}>
        <Field id="title" value={c.title} placeholder="Títol diapositiva" ctx={ctx}
          base={{ fontFamily: FD, fontSize: 56, color: SLIDE_BLUE, lineHeight: 1.1, marginBottom: 28, maxWidth: 900 }} />
        <Field id="content" value={c.content} placeholder="Text de la diapositiva" ctx={ctx}
          base={{ fontFamily: FB, fontSize: 20, color: SLIDE_BLUE, lineHeight: 1.5, maxWidth: 700 }} />
      </div>
    </div>
  )
}

function TitleContentImage({ c, ctx }: LayoutProps) {
  return (
    <div style={{ width: W, height: H, background: SLIDE_WHITE, position: "relative" }}>
      <Header ctx={ctx} />
      <div style={{ position: "absolute", top: 140, left: 64, right: 624 }}>
        <Field id="title" value={c.title} placeholder="Títol diapositiva" ctx={ctx}
          base={{ fontFamily: FD, fontSize: 56, color: SLIDE_BLUE, lineHeight: 1.1, marginBottom: 28 }} />
        <Field id="content" value={c.content} placeholder="Text de la diapositiva" ctx={ctx}
          base={{ fontFamily: FB, fontSize: 20, color: SLIDE_BLUE, lineHeight: 1.5 }} />
      </div>
      <ImageSlot id="image1" ctx={ctx} style={{ position: "absolute", right: 64, bottom: 64, width: 560, height: 420, borderRadius: 16 }} />
    </div>
  )
}

function TwoImages({ c, ctx }: LayoutProps) {
  return (
    <div style={{ width: W, height: H, background: SLIDE_WHITE, position: "relative" }}>
      <Header ctx={ctx} />
      <div style={{ position: "absolute", top: 140, left: 64, right: 64 }}>
        <Field id="title" value={c.title} placeholder="Títol diapositiva" ctx={ctx}
          base={{ fontFamily: FD, fontSize: 56, color: SLIDE_BLUE, lineHeight: 1.1, marginBottom: 28 }} />
      </div>
      <div style={{ position: "absolute", top: 268, left: 64, right: 64, bottom: 64, display: "flex", gap: 24 }}>
        <ImageSlot id="image1" ctx={ctx} style={{ flex: 1, borderRadius: 16 }} />
        <ImageSlot id="image2" ctx={ctx} style={{ flex: 1, borderRadius: 16 }} />
      </div>
    </div>
  )
}

function FullImage({ ctx }: LayoutProps) {
  return (
    <div style={{ width: W, height: H, background: SLIDE_WHITE, position: "relative" }}>
      <Header ctx={ctx} />
      <ImageSlot id="image1" ctx={ctx} style={{ position: "absolute", top: 140, left: 64, right: 64, bottom: 56, borderRadius: 16 }} />
    </div>
  )
}

function BigQuote({ c, ctx }: LayoutProps) {
  return (
    <div style={{ width: W, height: H, background: SLIDE_WHITE, position: "relative" }}>
      <Header ctx={ctx} />
      <div style={{ position: "absolute", top: 116, left: 64, right: 650 }}>
        <Field id="text" value={c.text} placeholder="Lorem ipsum dolor sit amet, consectetur adipiscing elit." ctx={ctx}
          base={{ fontFamily: FBSemi, fontSize: 42, fontWeight: 600, color: SLIDE_BLUE, lineHeight: 1.25 }} />
      </div>
    </div>
  )
}

function QuoteImage({ c, ctx }: LayoutProps) {
  return (
    <ImageSlot id="bgImage" ctx={ctx} style={{ width: W, height: H, position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 160px" }}>
        <Field id="text" value={c.text} placeholder="Text destacat o alguna frase que es vulgui destacar sobre una imatge." ctx={ctx}
          base={{ fontFamily: FBSemi, fontSize: 44, fontWeight: 600, color: SLIDE_WHITE, lineHeight: 1.3, textAlign: "center" }} />
      </div>
      <Header ctx={ctx} light />
    </ImageSlot>
  )
}

function ImageTextSplit({ c, ctx }: LayoutProps) {
  return (
    <div style={{ width: W, height: H, background: SLIDE_WHITE, position: "relative", display: "flex" }}>
      <Header ctx={ctx} />
      <div style={{ width: "42%", paddingTop: 150, paddingLeft: 64, paddingRight: 40 }}>
        <Field id="title" value={c.title} placeholder="Títol diapositiva" ctx={ctx}
          base={{ fontFamily: FD, fontSize: 48, color: SLIDE_BLUE, lineHeight: 1.1, marginBottom: 24 }} />
        <Field id="content" value={c.content} placeholder="Text de la diapositiva" ctx={ctx}
          base={{ fontFamily: FB, fontSize: 19, color: SLIDE_BLUE, lineHeight: 1.5 }} />
      </div>
      <ImageSlot id="image1" ctx={ctx} style={{ flex: 1 }} />
    </div>
  )
}

function Closing({ ctx }: LayoutProps) {
  return (
    <div style={{ width: W, height: H, ...WAVE_BG, position: "relative", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <Shield size={88} />
        <div style={{ fontFamily: FD, fontSize: 48, color: SLIDE_WHITE, lineHeight: 1.05 }}>
          CLUB ESPORTIU<br />EUROPA
        </div>
      </div>
      <span style={{ position: "absolute", bottom: 56, fontFamily: FB, fontSize: 14, color: "rgba(255,255,255,.6)", textTransform: "uppercase" }}>
        {ctx.monthYear || "MES, 2026"}
      </span>
    </div>
  )
}

// ─── Element lliure (text / imatge / forma) arrossegable i redimensionable ───

function FreeElementBox({ el, scale, selected, ctx }: {
  el: FreeElement
  scale: number
  selected: boolean
  ctx: EditCtx
}) {
  const dragState = useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(null)
  const resizeState = useRef<{ startX: number; startY: number; origW: number; origH: number } | null>(null)

  function handleDragStart(e: React.PointerEvent) {
    if (!ctx.editable) return
    e.stopPropagation()
    ;(e.target as Element).setPointerCapture(e.pointerId)
    dragState.current = { startX: e.clientX, startY: e.clientY, origX: el.x, origY: el.y }
    ctx.onSelectElement?.(el.id)
  }

  function handleDragMove(e: React.PointerEvent) {
    if (!dragState.current) return
    const dx = (e.clientX - dragState.current.startX) / scale
    const dy = (e.clientY - dragState.current.startY) / scale
    ctx.onUpdateElement?.(el.id, { x: dragState.current.origX + dx, y: dragState.current.origY + dy })
  }

  function handleDragEnd() {
    dragState.current = null
  }

  function handleResizeStart(e: React.PointerEvent) {
    e.stopPropagation()
    ;(e.target as Element).setPointerCapture(e.pointerId)
    resizeState.current = { startX: e.clientX, startY: e.clientY, origW: el.width, origH: el.height }
  }

  function handleResizeMove(e: React.PointerEvent) {
    if (!resizeState.current) return
    const dx = (e.clientX - resizeState.current.startX) / scale
    const dy = (e.clientY - resizeState.current.startY) / scale
    ctx.onUpdateElement?.(el.id, {
      width: Math.max(40, resizeState.current.origW + dx),
      height: Math.max(30, resizeState.current.origH + dy),
    })
  }

  function handleResizeEnd() {
    resizeState.current = null
  }

  const style: TextStyle = el.style ?? {}

  return (
    <div
      style={{
        position: "absolute", left: el.x, top: el.y, width: el.width, height: el.height,
        outline: selected ? "2px solid #0a2ea0" : "1px dashed transparent",
        cursor: ctx.editable ? "move" : "default",
      }}
      onPointerDown={handleDragStart}
      onPointerMove={handleDragMove}
      onPointerUp={handleDragEnd}
      onClick={(e) => { e.stopPropagation(); ctx.onSelectElement?.(el.id) }}
    >
      {el.type === "text" && (
        <div
          contentEditable={ctx.editable}
          suppressContentEditableWarning
          onBlur={(e) => ctx.onUpdateElement?.(el.id, { text: e.currentTarget.textContent ?? "" })}
          style={{
            width: "100%", height: "100%", overflow: "hidden",
            fontFamily: FB,
            fontSize: style.fontSize ?? 24,
            fontWeight: style.fontWeight ?? 400,
            color: style.color ?? SLIDE_BLACK,
          }}
        >
          {el.text || "Text"}
        </div>
      )}
      {el.type === "image" && (
        el.src
          ? // eslint-disable-next-line @next/next/no-img-element
            <img src={el.src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          : <div style={{ width: "100%", height: "100%", background: SLIDE_GRAY }} />
      )}
      {el.type === "shape" && (
        <div style={{ width: "100%", height: "100%", background: el.shapeColor ?? SLIDE_BLUE, borderRadius: 6 }} />
      )}

      {ctx.editable && selected && (
        <>
          <button
            onClick={(e) => { e.stopPropagation(); ctx.onDeleteElement?.(el.id) }}
            style={{
              position: "absolute", top: -10, right: -10, width: 20, height: 20, borderRadius: "50%",
              background: "#e0334f", color: "#fff", fontSize: 12, lineHeight: 1, border: "none", cursor: "pointer",
            }}
            aria-label="Eliminar element"
          >
            ×
          </button>
          <div
            onPointerDown={handleResizeStart}
            onPointerMove={handleResizeMove}
            onPointerUp={handleResizeEnd}
            style={{
              position: "absolute", bottom: -6, right: -6, width: 14, height: 14, borderRadius: 3,
              background: "#0a2ea0", cursor: "nwse-resize",
            }}
          />
        </>
      )}
    </div>
  )
}

// ─── Mapa de layouts ──────────────────────────────────────────────────────────

const LAYOUTS: Record<SlideLayout, React.FC<LayoutProps>> = {
  "cover":               Cover,
  "section":              Section,
  "title-content":        TitleContent,
  "title-content-image":  TitleContentImage,
  "two-images":           TwoImages,
  "full-image":           FullImage,
  "big-quote":            BigQuote,
  "quote-image":          QuoteImage,
  "image-text-split":     ImageTextSplit,
  "closing":              Closing,
}

// ─── SlidePreview ─────────────────────────────────────────────────────────────

interface SlidePreviewProps extends EditCtx {
  layout: SlideLayout
  content?: Record<string, string>
  /** Amplada del contenidor destí en px. El slide es redueix per ajustar-s'hi. */
  width?: number
}

export function SlidePreview({ layout, content = {}, width = 640, ...ctx }: SlidePreviewProps) {
  const scale = width / W
  const Renderer = LAYOUTS[layout]

  return (
    <div
      style={{
        width,
        height: H * scale,
        overflow: "hidden",
        position: "relative",
        borderRadius: 4,
      }}
      onClick={() => ctx.editable && ctx.onSelectField?.(null)}
    >
      <div
        style={{
          width: W,
          height: H,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          position: "absolute",
          top: 0,
          left: 0,
          fontSmooth: "always",
          WebkitFontSmoothing: "antialiased",
        }}
      >
        <Renderer c={content} ctx={ctx} />
        {ctx.elements?.map((el) => (
          <FreeElementBox key={el.id} el={el} scale={scale} selected={ctx.selectedElementId === el.id} ctx={ctx} />
        ))}
      </div>
    </div>
  )
}
