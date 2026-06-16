"use client"

import { useState, useCallback, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import {
  DndContext, closestCenter, PointerSensor, useSensor, useSensors,
  type DragEndEvent,
} from "@dnd-kit/core"
import {
  SortableContext, verticalListSortingStrategy,
  useSortable, arrayMove,
} from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { SlidePreview } from "./SlidePreview"
import { ImagePicker } from "./ImagePicker"
import { SLIDE_DEFS, type SlideLayout, type TextStyle, type FreeElement } from "@/lib/templates/presentations"
import {
  Plus, Trash2, GripVertical, Download, ChevronLeft,
  ChevronRight, X, Type, Square, Image as ImageIcon, Bold,
  Save, Loader2,
} from "lucide-react"
import Link from "next/link"

// ─── Types ────────────────────────────────────────────────────────────────────

export interface Slide {
  id: string
  layout: SlideLayout
  content: Record<string, string>
  styles?: Record<string, TextStyle>
  images?: Record<string, string>
  elements?: FreeElement[]
}

const COLOR_SWATCHES = ["#0a2ea0", "#C8A84B", "#0a0a14", "#ffffff", "#6B7280"]

interface SlideMeta {
  sectionName: string
  monthYear: string
  sectionNumber: number
}

/** Calcula, per a cada diapositiva, el nom de secció vigent (de la darrera "section" anterior),
 *  el mes/any (definit a la portada) i el número de secció — es propaguen automàticament. */
function computeSlideMeta(slides: Slide[]): SlideMeta[] {
  const monthYear = slides.find(s => s.layout === "cover")?.content.monthYear ?? ""
  let sectionName = ""
  let sectionNumber = 0
  return slides.map(s => {
    if (s.layout === "section") {
      sectionNumber += 1
      sectionName = s.content.title || ""
    }
    return { sectionName, monthYear, sectionNumber }
  })
}

// ─── Sortable thumbnail ───────────────────────────────────────────────────────

function SortableSlide({
  slide, index, isActive, onClick, onDelete, meta,
}: {
  slide: Slide
  index: number
  isActive: boolean
  onClick: () => void
  onDelete: () => void
  meta: SlideMeta
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: slide.id })

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
    zIndex: isDragging ? 999 : undefined,
  }

  return (
    <div ref={setNodeRef} style={style} className="group relative">
      <button
        onClick={onClick}
        className="w-full text-left"
        style={{
          padding: "6px 8px", borderRadius: 8,
          background: isActive ? "rgba(10,46,160,.18)" : "transparent",
          border: `1px solid ${isActive ? "rgba(10,46,160,.4)" : "transparent"}`,
          transition: ".15s",
        }}
      >
        <div className="pointer-events-none overflow-hidden" style={{ borderRadius: 4, border: "1px solid rgba(255,255,255,.08)" }}>
          <SlidePreview layout={slide.layout} content={slide.content} images={slide.images} width={184} {...meta} />
        </div>
        <div className="flex items-center justify-between mt-1.5 px-0.5">
          <span style={{ fontSize: 10, color: isActive ? "rgba(255,255,255,.8)" : "rgba(255,255,255,.35)", fontFamily: "var(--font)" }}>
            {String(index + 1).padStart(2, "0")} · {SLIDE_DEFS.find(d => d.layout === slide.layout)?.name ?? slide.layout}
          </span>
        </div>
      </button>

      <button
        {...attributes} {...listeners}
        className="absolute left-0.5 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 cursor-grab active:cursor-grabbing"
        style={{ color: "rgba(255,255,255,.3)", padding: 4, lineHeight: 0, transition: ".15s" }}
        aria-label="Arrossega per reordenar"
      >
        <GripVertical size={13} />
      </button>

      <button
        onClick={(e) => { e.stopPropagation(); onDelete() }}
        className="absolute right-1 top-1 opacity-0 group-hover:opacity-100 rounded"
        style={{ color: "rgba(255,80,80,.7)", padding: 3, lineHeight: 0, transition: ".15s", background: "rgba(10,10,20,.6)" }}
        aria-label="Eliminar diapositiva"
      >
        <Trash2 size={11} />
      </button>
    </div>
  )
}

// ─── Add Slide Modal ──────────────────────────────────────────────────────────

function AddSlideModal({ onAdd, onClose }: { onAdd: (layout: SlideLayout) => void; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center"
      style={{ background: "rgba(0,0,0,.6)", backdropFilter: "blur(4px)" }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl mb-4 mx-4 rounded-[var(--radius-xl)] p-6"
        style={{ background: "var(--brand-dark)", border: "1px solid rgba(255,255,255,.1)", boxShadow: "var(--shadow)" }}
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <p style={{ fontFamily: "var(--font-display)", fontSize: 20, color: "rgba(255,255,255,.9)" }}>
            Afegir diapositiva
          </p>
          <button onClick={onClose} style={{ color: "rgba(255,255,255,.4)", lineHeight: 0 }}>
            <X size={18} />
          </button>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
          {SLIDE_DEFS.map(def => (
            <button
              key={def.layout}
              onClick={() => { onAdd(def.layout); onClose() }}
              className="group rounded-xl overflow-hidden text-left transition-all hover:scale-[1.03]"
              style={{ border: "1px solid rgba(255,255,255,.08)", transition: "var(--transition)" }}
            >
              <div className="pointer-events-none overflow-hidden">
                <SlidePreview layout={def.layout} content={def.defaultContent} width={200} />
              </div>
              <div className="p-2">
                <p style={{ fontSize: 11, color: "rgba(255,255,255,.7)", fontFamily: "var(--font)", fontWeight: 500 }}>{def.name}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Barra d'estil flotant (mida, gruix, color) ───────────────────────────────

function StyleToolbar({ style, onChange }: { style: TextStyle; onChange: (patch: Partial<TextStyle>) => void }) {
  const size = style.fontSize ?? 24
  const bold = (style.fontWeight ?? 400) >= 600

  return (
    <div
      className="flex items-center gap-3 px-3 shrink-0"
      style={{ height: 44, background: "var(--brand-dark)", borderBottom: "1px solid rgba(255,255,255,.08)" }}
    >
      <span style={{ fontSize: 11, color: "rgba(255,255,255,.4)", letterSpacing: ".04em" }}>MIDA</span>
      <div className="flex items-center gap-1">
        <button onClick={() => onChange({ fontSize: Math.max(10, size - 4) })} className="icon-btn" style={{ width: 26, height: 26, color: "#fff" }}>−</button>
        <span style={{ fontSize: 12, color: "#fff", width: 28, textAlign: "center" }}>{size}</span>
        <button onClick={() => onChange({ fontSize: size + 4 })} className="icon-btn" style={{ width: 26, height: 26, color: "#fff" }}>+</button>
      </div>

      <div style={{ width: 1, height: 20, background: "rgba(255,255,255,.1)" }} />

      <button
        onClick={() => onChange({ fontWeight: bold ? 400 : 700 })}
        className="icon-btn"
        style={{ width: 28, height: 28, color: bold ? "#0a2ea0" : "#fff", background: bold ? "rgba(255,255,255,.9)" : "transparent" }}
        aria-label="Negreta"
      >
        <Bold size={14} />
      </button>

      <div style={{ width: 1, height: 20, background: "rgba(255,255,255,.1)" }} />

      <span style={{ fontSize: 11, color: "rgba(255,255,255,.4)", letterSpacing: ".04em" }}>COLOR</span>
      <div className="flex items-center gap-1.5">
        {COLOR_SWATCHES.map((c) => (
          <button
            key={c}
            onClick={() => onChange({ color: c })}
            style={{
              width: 18, height: 18, borderRadius: "50%", background: c,
              border: style.color === c ? "2px solid #fff" : "1px solid rgba(255,255,255,.3)",
              cursor: "pointer",
            }}
            aria-label={`Color ${c}`}
          />
        ))}
      </div>
    </div>
  )
}

// ─── Export area (hidden, full-size slides for PDF capture) ──────────────────

function ExportArea({ slides }: { slides: Slide[] }) {
  const meta = computeSlideMeta(slides)
  return (
    <div id="export-area" style={{ position: "fixed", top: 0, left: 0, width: 1280, zIndex: -1, pointerEvents: "none" }}>
      {slides.map((slide, i) => (
        <div key={slide.id} id={`export-${slide.id}`} style={{ width: 1280, height: 720 }}>
          <SlidePreview
            layout={slide.layout} content={slide.content} width={1280}
            styles={slide.styles} images={slide.images} elements={slide.elements}
            {...meta[i]}
          />
        </div>
      ))}
    </div>
  )
}

// ─── Main Editor ──────────────────────────────────────────────────────────────

interface PresentationEditorProps {
  initialTitle?: string
  initialSlides?: Slide[]
}

export function PresentationEditor({
  initialTitle = "Presentació sense títol",
  initialSlides,
}: PresentationEditorProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const loadId = searchParams.get("id")

  const [previewWidth, setPreviewWidth] = useState(720)

  const defaultSlide: Slide = {
    id: "slide-initial",
    layout: "cover",
    content: { ...SLIDE_DEFS[0].defaultContent },
  }

  const [title, setTitle] = useState(initialTitle)
  const [slides, setSlides] = useState<Slide[]>(initialSlides ?? [defaultSlide])
  const [activeId, setActiveId] = useState<string>(slides[0]?.id ?? "")
  const [showAddModal, setShowAddModal] = useState(false)
  const [exporting, setExporting] = useState(false)
  const [saving, setSaving] = useState(false)
  const [presentationId, setPresentationId] = useState<string | null>(null)
  const [loadingDesign, setLoadingDesign] = useState(!!loadId)

  const [selectedField, setSelectedField] = useState<string | null>(null)
  const [selectedElementId, setSelectedElementId] = useState<string | null>(null)
  const [imagePickerFor, setImagePickerFor] = useState<{ kind: "field" | "element"; id: string } | null>(null)

  const activeSlide = slides.find(s => s.id === activeId) ?? slides[0]
  const activeIndex = slides.findIndex(s => s.id === activeId)
  const slideMeta = computeSlideMeta(slides)
  const activeMeta = slideMeta[activeIndex] ?? { sectionName: "", monthYear: "", sectionNumber: 0 }

  // ── Carregar presentació existent ──
  useEffect(() => {
    if (!loadId) return
    fetch(`/api/presentations/${loadId}`)
      .then((r) => r.json())
      .then((d) => {
        if (d.design) {
          const content = d.design.content as { title?: string; slides?: Slide[] }
          setTitle(content.title ?? d.design.name)
          if (content.slides?.length) {
            setSlides(content.slides)
            setActiveId(content.slides[0].id)
          }
          setPresentationId(d.design.id)
        }
      })
      .finally(() => setLoadingDesign(false))
  }, [loadId])

  useEffect(() => {
    setSelectedField(null)
    setSelectedElementId(null)
  }, [activeId])

  // ── DnD ──

  const previewAreaRef = useCallback((node: HTMLDivElement | null) => {
    if (!node) return
    const ro = new ResizeObserver(entries => {
      const w = entries[0]?.contentRect.width ?? 720
      setPreviewWidth(Math.min(900, Math.floor(w * 0.88)))
    })
    ro.observe(node)
  }, [])

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }))

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over || active.id === over.id) return
    setSlides(s => arrayMove(s, s.findIndex(x => x.id === active.id), s.findIndex(x => x.id === over.id)))
  }

  // ── Slide ops ──

  function addSlide(layout: SlideLayout) {
    const def = SLIDE_DEFS.find(d => d.layout === layout)!
    const slide: Slide = { id: crypto.randomUUID(), layout, content: { ...def.defaultContent } }
    const insertAt = activeIndex + 1
    setSlides(s => [...s.slice(0, insertAt), slide, ...s.slice(insertAt)])
    setActiveId(slide.id)
  }

  function deleteSlide(id: string) {
    if (slides.length <= 1) return
    const idx = slides.findIndex(s => s.id === id)
    setSlides(s => s.filter(x => x.id !== id))
    setActiveId(prev => prev === id ? (slides[idx + 1]?.id ?? slides[idx - 1]?.id ?? "") : prev)
  }

  function patchActiveSlide(patch: Partial<Slide>) {
    setSlides(s => s.map(sl => sl.id === activeId ? { ...sl, ...patch } : sl))
  }

  function updateContent(field: string, value: string) {
    patchActiveSlide({ content: { ...activeSlide.content, [field]: value } })
  }

  function updateFieldStyle(field: string, patch: Partial<TextStyle>) {
    patchActiveSlide({ styles: { ...activeSlide.styles, [field]: { ...activeSlide.styles?.[field], ...patch } } })
  }

  function pickImageForField(field: string, url: string) {
    patchActiveSlide({ images: { ...activeSlide.images, [field]: url } })
  }

  // ── Elements lliures ──

  function addElement(type: FreeElement["type"]) {
    const el: FreeElement = {
      id: crypto.randomUUID(), type, x: 480, y: 280, width: type === "text" ? 320 : 200, height: type === "text" ? 60 : 150,
      text: type === "text" ? "Text nou" : undefined,
      shapeColor: type === "shape" ? "#0a2ea0" : undefined,
    }
    patchActiveSlide({ elements: [...(activeSlide.elements ?? []), el] })
    setSelectedElementId(el.id)
    setSelectedField(null)
  }

  function updateElement(id: string, patch: Partial<FreeElement>) {
    patchActiveSlide({ elements: (activeSlide.elements ?? []).map(el => el.id === id ? { ...el, ...patch } : el) })
  }

  function updateElementStyle(id: string, patch: Partial<TextStyle>) {
    const el = activeSlide.elements?.find(e => e.id === id)
    updateElement(id, { style: { ...el?.style, ...patch } })
  }

  function deleteElement(id: string) {
    patchActiveSlide({ elements: (activeSlide.elements ?? []).filter(el => el.id !== id) })
    setSelectedElementId(null)
  }

  // ── Selecció d'imatge ──

  function handleImageSelected(url: string) {
    if (!imagePickerFor) return
    if (imagePickerFor.kind === "field") pickImageForField(imagePickerFor.id, url)
    else updateElement(imagePickerFor.id, { src: url })
    setImagePickerFor(null)
  }

  // ── Desar ──

  async function savePresentation() {
    setSaving(true)
    try {
      const body = { title, content: { title, slides } }
      if (presentationId) {
        await fetch(`/api/presentations/${presentationId}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
      } else {
        const res = await fetch("/api/presentations", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
        const data = await res.json()
        if (data.design?.id) {
          setPresentationId(data.design.id)
          router.replace(`/presentations/new?id=${data.design.id}`)
        }
      }
    } finally {
      setSaving(false)
    }
  }

  // ── PDF Export ──

  async function exportPDF() {
    setExporting(true)
    try {
      await document.fonts.ready

      // Espera que totes les imatges de l'àrea d'exportació estiguin carregades
      const exportRoot = document.getElementById("export-area")
      if (exportRoot) {
        const imgs = Array.from(exportRoot.querySelectorAll("img"))
        await Promise.all(imgs.map((img) =>
          img.complete ? Promise.resolve() : new Promise((resolve) => {
            img.addEventListener("load", resolve, { once: true })
            img.addEventListener("error", resolve, { once: true })
          })
        ))
      }

      const [{ default: html2canvas }, { default: jsPDF }] = await Promise.all([
        import("html2canvas"), import("jspdf"),
      ])

      // Captura totes les diapositives en paral·lel (molt més ràpid que seqüencial)
      const canvases = await Promise.all(slides.map((slide) => {
        const el = document.getElementById(`export-${slide.id}`)
        if (!el) return null
        return html2canvas(el, { width: 1280, height: 720, scale: 2, useCORS: true, logging: false, backgroundColor: "#ffffff" })
      }))

      const pdf = new jsPDF({ orientation: "landscape", unit: "px", format: [1280, 720], compress: true })
      canvases.forEach((canvas, i) => {
        if (!canvas) return
        const img = canvas.toDataURL("image/png")
        if (i > 0) pdf.addPage([1280, 720], "landscape")
        pdf.addImage(img, "PNG", 0, 0, 1280, 720)
      })
      pdf.save(`${title.replace(/[^a-z0-9àáâäèéêëìíîïòóôöùúûü\s]/gi, "")}.pdf`)
    } catch (err) {
      console.error("Error exportant PDF:", err)
    } finally {
      setExporting(false)
    }
  }

  // ── Estil actiu per a la toolbar ──

  const selectedElement = activeSlide?.elements?.find(e => e.id === selectedElementId)
  const currentStyle: TextStyle | null =
    selectedField ? (activeSlide.styles?.[selectedField] ?? {}) :
    selectedElement ? (selectedElement.style ?? {}) : null

  function handleStyleChange(patch: Partial<TextStyle>) {
    if (selectedField) updateFieldStyle(selectedField, patch)
    else if (selectedElementId) updateElementStyle(selectedElementId, patch)
  }

  if (loadingDesign) {
    return (
      <div className="flex items-center justify-center" style={{ height: "100vh", background: "var(--bg-body)" }}>
        <Loader2 size={20} className="animate-spin" style={{ color: "var(--brand)" }} />
      </div>
    )
  }

  return (
    <div className="flex flex-col" style={{ height: "100vh", background: "var(--bg-body)" }}>

      {/* Top bar */}
      <div className="flex items-center gap-3 px-4 shrink-0" style={{ height: 52, background: "var(--bg)", borderBottom: "1px solid var(--border)", boxShadow: "var(--shadow-xs)" }}>
        <Link href="/presentations" className="shrink-0" style={{ color: "var(--text3)", lineHeight: 0 }} aria-label="Tornar">
          <ChevronLeft size={18} />
        </Link>

        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          className="text-sm font-semibold flex-1 min-w-0 bg-transparent border-none outline-none"
          style={{ color: "var(--text)", fontFamily: "var(--font)" }}
          placeholder="Títol de la presentació"
        />

        <div className="flex items-center gap-1.5 shrink-0">
          <button onClick={() => addElement("text")} className="icon-btn" aria-label="Afegir text" title="Afegir caixa de text">
            <Type size={16} />
          </button>
          <button onClick={() => addElement("shape")} className="icon-btn" aria-label="Afegir forma" title="Afegir forma">
            <Square size={16} />
          </button>
          <button onClick={() => setImagePickerFor({ kind: "element", id: "__new__" })} className="icon-btn" aria-label="Afegir imatge" title="Afegir imatge lliure">
            <ImageIcon size={16} />
          </button>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span style={{ fontSize: 12, color: "var(--text3)" }}>{activeIndex + 1} / {slides.length}</span>

          <button onClick={() => setShowAddModal(true)} className="flex items-center gap-1.5 btn-secondary" style={{ padding: "6px 12px", fontSize: 12 }}>
            <Plus size={13} />
            Diapositiva
          </button>

          <button onClick={savePresentation} disabled={saving} className="flex items-center gap-1.5 btn-secondary" style={{ padding: "6px 14px", fontSize: 12 }}>
            {saving ? <Loader2 size={13} className="animate-spin" /> : <Save size={13} />}
            {saving ? "Desant…" : "Desar"}
          </button>

          <button onClick={exportPDF} disabled={exporting} className="flex items-center gap-1.5 btn-primary" style={{ padding: "6px 14px", fontSize: 12 }}>
            <Download size={13} />
            {exporting ? "Exportant…" : "Exportar PDF"}
          </button>
        </div>
      </div>

      {/* Style toolbar (visible only with selection) */}
      {currentStyle && <StyleToolbar style={currentStyle} onChange={handleStyleChange} />}

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">

        {/* Left: slide list */}
        <aside className="flex flex-col overflow-y-auto shrink-0" style={{ width: 212, background: "var(--brand-dark)", borderRight: "1px solid rgba(255,255,255,.06)" }}>
          <div className="p-2 space-y-1">
            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
              <SortableContext items={slides.map(s => s.id)} strategy={verticalListSortingStrategy}>
                {slides.map((slide, i) => (
                  <SortableSlide
                    key={slide.id} slide={slide} index={i} isActive={slide.id === activeId}
                    onClick={() => setActiveId(slide.id)} onDelete={() => deleteSlide(slide.id)}
                    meta={slideMeta[i]}
                  />
                ))}
              </SortableContext>
            </DndContext>
          </div>

          <div className="p-2 mt-auto sticky bottom-0" style={{ background: "var(--brand-dark)" }}>
            <button
              onClick={() => setShowAddModal(true)}
              className="w-full flex items-center justify-center gap-2 rounded-[10px] py-2"
              style={{ border: "1px dashed rgba(255,255,255,.15)", color: "rgba(255,255,255,.35)", fontSize: 12, fontFamily: "var(--font)", transition: "var(--transition)" }}
            >
              <Plus size={13} />
              Afegir diapositiva
            </button>
          </div>
        </aside>

        {/* Center: preview */}
        <div className="flex flex-col flex-1 overflow-hidden">
          <div ref={previewAreaRef} className="flex items-center justify-center flex-1 overflow-hidden relative" style={{ background: "#1a1a2e", minHeight: 0 }}>
            <div style={{ maxWidth: "90%", maxHeight: "90%" }}>
              {activeSlide && (
                <div style={{ boxShadow: "0 8px 48px rgba(0,0,0,.6)", borderRadius: 4, overflow: "hidden" }}>
                  <SlidePreview
                    layout={activeSlide.layout}
                    content={activeSlide.content}
                    width={previewWidth}
                    editable
                    styles={activeSlide.styles}
                    images={activeSlide.images}
                    selectedField={selectedField}
                    onEditField={updateContent}
                    onSelectField={(id) => { setSelectedField(id); setSelectedElementId(null) }}
                    onPickImage={(id) => setImagePickerFor({ kind: "field", id })}
                    elements={activeSlide.elements}
                    selectedElementId={selectedElementId}
                    onSelectElement={(id) => { setSelectedElementId(id); setSelectedField(null) }}
                    onUpdateElement={updateElement}
                    onDeleteElement={deleteElement}
                    sectionName={activeMeta.sectionName}
                    monthYear={activeMeta.monthYear}
                    sectionNumber={activeMeta.sectionNumber}
                  />
                </div>
              )}
            </div>

            <button
              onClick={() => { const prev = slides[activeIndex - 1]; if (prev) setActiveId(prev.id) }}
              disabled={activeIndex === 0}
              className="absolute left-3"
              style={{ color: "rgba(255,255,255,.3)", padding: 8, lineHeight: 0, transition: "var(--transition)" }}
              aria-label="Anterior"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              onClick={() => { const next = slides[activeIndex + 1]; if (next) setActiveId(next.id) }}
              disabled={activeIndex === slides.length - 1}
              className="absolute right-3"
              style={{ color: "rgba(255,255,255,.3)", padding: 8, lineHeight: 0, transition: "var(--transition)" }}
              aria-label="Següent"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>

        {/* Right: mini panel de canvi de layout */}
        <aside className="shrink-0 overflow-y-auto" style={{ width: 270, background: "var(--bg)", borderLeft: "1px solid var(--border)", padding: "12px 10px" }}>
          <p className="text-[10px] font-semibold uppercase tracking-widest mb-3 px-2" style={{ color: "var(--text3)" }}>
            Canviar layout
          </p>
          <div className="space-y-2">
            {SLIDE_DEFS.map(def => (
              <button
                key={def.layout}
                onClick={() => setSlides(s => s.map(sl => sl.id === activeId ? { ...sl, layout: def.layout, content: { ...def.defaultContent, ...sl.content } } : sl))}
                className="w-full rounded-[var(--radius)] overflow-hidden text-left transition-all"
                style={{
                  border: `1px solid ${activeSlide?.layout === def.layout ? "var(--brand)" : "var(--border)"}`,
                  background: activeSlide?.layout === def.layout ? "var(--brand-dim)" : "transparent",
                  transition: "var(--transition)",
                }}
              >
                <div className="pointer-events-none overflow-hidden" style={{ borderRadius: "6px 6px 0 0" }}>
                  <SlidePreview layout={def.layout} content={def.defaultContent} width={248} />
                </div>
                <div className="px-2.5 py-1.5">
                  <p style={{ fontSize: 11, color: "var(--text)", fontWeight: 500 }}>{def.name}</p>
                </div>
              </button>
            ))}
          </div>
        </aside>
      </div>

      <ExportArea slides={slides} />

      {showAddModal && <AddSlideModal onAdd={addSlide} onClose={() => setShowAddModal(false)} />}

      {imagePickerFor && (
        <ImagePicker
          onClose={() => setImagePickerFor(null)}
          onSelect={(url) => {
            if (imagePickerFor.kind === "element" && imagePickerFor.id === "__new__") {
              const el: FreeElement = { id: crypto.randomUUID(), type: "image", x: 440, y: 240, width: 300, height: 200, src: url }
              patchActiveSlide({ elements: [...(activeSlide.elements ?? []), el] })
              setSelectedElementId(el.id)
              setImagePickerFor(null)
            } else {
              handleImageSelected(url)
            }
          }}
        />
      )}
    </div>
  )
}
