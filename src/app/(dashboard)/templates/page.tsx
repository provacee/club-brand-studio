import Link from "next/link"
import { SEED_TEMPLATES } from "@/lib/templates/seed"
import { LayoutTemplate, ArrowRight } from "lucide-react"

const CATEGORY_LABELS: Record<string, string> = {
  CARTELL:     "Cartells i publicacions",
  PRESENTACIO: "Presentacions",
  DOCUMENT:    "Documents",
  XARXES:      "Xarxes socials",
}

export default function TemplatesPage() {
  const byCategory = SEED_TEMPLATES.reduce<Record<string, typeof SEED_TEMPLATES>>(
    (acc, t) => { if (!acc[t.category]) acc[t.category] = []; acc[t.category].push(t); return acc },
    {}
  )

  return (
    <div className="p-8 max-w-5xl mx-auto">

      <div className="mb-8">
        <h1 className="text-3xl mb-1" style={{ color: "var(--text)", fontFamily: "var(--font-display)" }}>
          Plantilles
        </h1>
        <p className="text-sm" style={{ color: "var(--text3)" }}>
          Totes les plantilles apliquen automàticament la identitat visual del CE Europa
        </p>
      </div>

      {Object.entries(byCategory).map(([category, templates]) => (
        <section key={category} className="mb-10">
          <p className="text-[11px] font-semibold uppercase tracking-widest mb-4" style={{ color: "var(--text3)" }}>
            {CATEGORY_LABELS[category] ?? category}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {templates.map((template) => (
              <Link
                key={template.subtype}
                href={`/designs/new?template=${template.subtype}`}
                className="card-interactive group overflow-hidden"
              >
                {/* Thumbnail */}
                <div className="aspect-square flex items-center justify-center" style={{ background: "var(--bg2)" }}>
                  <LayoutTemplate className="h-10 w-10" style={{ color: "var(--brand)" }} />
                </div>
                {/* Info */}
                <div className="p-3">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-semibold leading-snug" style={{ color: "var(--text)" }}>
                      {template.name}
                    </p>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: "var(--brand)" }} />
                  </div>
                  {template.description && (
                    <p className="text-[11px] mt-0.5" style={{ color: "var(--text3)" }}>
                      {template.description}
                    </p>
                  )}
                  <div className="mt-2">
                    <span className="badge">{template.width}×{template.height}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
