import Link from "next/link"
import { SLIDE_DEFS } from "@/lib/templates/presentations"
import { SlidePreview } from "@/components/slides/SlidePreview"
import { ArrowRight, Plus, FileText } from "lucide-react"
import { prisma } from "@/lib/prisma"
import { createClient } from "@/lib/supabase/server"

const TEMPLATE_SUBTYPE = "presentacio-lliure"

async function getSavedPresentations() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return []

  const template = await prisma.template.findUnique({ where: { subtype: TEMPLATE_SUBTYPE } })
  if (!template) return []

  return prisma.design.findMany({
    where: { createdById: user.id, templateId: template.id },
    orderBy: { updatedAt: "desc" },
  })
}

export default async function PresentationsPage() {
  const saved = await getSavedPresentations()

  return (
    <div className="p-8 max-w-6xl mx-auto">

      {/* Capçalera */}
      <div className="mb-8 flex items-end justify-between">
        <div>
          <h1 className="text-3xl mb-1" style={{ color: "var(--text)", fontFamily: "var(--font-display)" }}>
            Presentacions
          </h1>
          <p className="text-sm" style={{ color: "var(--text3)" }}>
            Diapositives 16:9 · Blau <span className="font-mono" style={{ color: "var(--brand)" }}>#0a2ea0</span> · Escapulada + General Sans
          </p>
        </div>
        <Link href="/presentations/new" className="btn-primary flex items-center gap-2">
          <Plus size={15} />
          Nova presentació
        </Link>
      </div>

      {/* Presentacions guardades */}
      {saved.length > 0 && (
        <div className="mb-10">
          <p className="text-[11px] font-semibold uppercase tracking-widest mb-4" style={{ color: "var(--text3)" }}>
            Les meves presentacions
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {saved.map((d) => (
              <Link
                key={d.id}
                href={`/presentations/new?id=${d.id}`}
                className="card-interactive flex items-center gap-3 p-4"
              >
                <div className="shrink-0 rounded-[var(--radius)] flex items-center justify-center" style={{ width: 40, height: 40, background: "var(--brand-dim)", color: "var(--brand)" }}>
                  <FileText size={18} />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold truncate" style={{ color: "var(--text)" }}>{d.name}</p>
                  <p className="text-xs mt-0.5" style={{ color: "var(--text3)" }}>
                    Actualitzat {new Date(d.updatedAt).toLocaleDateString("ca-ES")}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Galeria de layouts */}
      <p className="text-[11px] font-semibold uppercase tracking-widest mb-4" style={{ color: "var(--text3)" }}>
        Layouts disponibles
      </p>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {SLIDE_DEFS.map((slide) => (
          <Link
            key={slide.layout}
            href={`/presentations/new?layout=${slide.layout}`}
            className="card-interactive group overflow-hidden"
          >
            {/* Preview visual */}
            <div style={{ background: "#0a0a14", lineHeight: 0 }}>
              <SlidePreview
                layout={slide.layout}
                content={slide.defaultContent}
                width={600}
              />
            </div>

            {/* Info */}
            <div className="p-4 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold" style={{ color: "var(--text)" }}>
                  {slide.name}
                </p>
                <p className="text-xs mt-0.5" style={{ color: "var(--text3)" }}>
                  {slide.description}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {slide.fields.map((f) => (
                    <span key={f.id} className="badge">{f.label}</span>
                  ))}
                </div>
              </div>
              <ArrowRight
                className="h-4 w-4 shrink-0 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ color: "var(--brand)" }}
              />
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
