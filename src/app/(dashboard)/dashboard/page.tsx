import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import { CLUB } from "@/config/club"
import { Plus, LayoutTemplate, FileImage, Sparkles } from "lucide-react"

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const userName = user?.user_metadata?.name ?? user?.email?.split("@")[0] ?? "Usuari"

  return (
    <div className="p-8 max-w-5xl mx-auto">

      {/* Capçalera */}
      <div className="mb-8">
        <p className="text-[11px] font-semibold uppercase tracking-widest mb-1" style={{ color: "var(--text3)" }}>
          {CLUB.name}
        </p>
        <h1 className="text-3xl" style={{ color: "var(--text)", fontFamily: "var(--font-display)" }}>
          Hola, {userName}
        </h1>
      </div>

      {/* Accions ràpides */}
      <section className="mb-8">
        <p className="text-[11px] font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--text3)" }}>
          Accions ràpides
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">

          <Link
            href="/templates"
            className="flex items-center gap-4 rounded-[var(--radius-lg)] p-5 text-white transition-all hover:opacity-90 hover:scale-[1.01]"
            style={{
              background: "linear-gradient(135deg, var(--brand) 0%, var(--brand-mid) 100%)",
              boxShadow: "0 4px 20px var(--brand-glow)",
              transition: "var(--transition)",
            }}
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ background: "rgba(255,255,255,.2)" }}>
              <Plus className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold text-sm">Crear disseny</p>
              <p className="text-xs opacity-70 mt-0.5">Escull una plantilla</p>
            </div>
          </Link>

          <Link href="/templates" className="card-interactive flex items-center gap-4 p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ background: "var(--brand-dim)" }}>
              <LayoutTemplate className="h-5 w-5" style={{ color: "var(--brand)" }} />
            </div>
            <div>
              <p className="font-semibold text-sm" style={{ color: "var(--text)" }}>Plantilles</p>
              <p className="text-xs mt-0.5" style={{ color: "var(--text3)" }}>Cartells, comunicats…</p>
            </div>
          </Link>

          <Link href="/designs" className="card-interactive flex items-center gap-4 p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ background: "var(--brand-dim)" }}>
              <FileImage className="h-5 w-5" style={{ color: "var(--brand)" }} />
            </div>
            <div>
              <p className="font-semibold text-sm" style={{ color: "var(--text)" }}>Els meus dissenys</p>
              <p className="text-xs mt-0.5" style={{ color: "var(--text3)" }}>Esborranys i publicats</p>
            </div>
          </Link>

        </div>
      </section>

      {/* Plantilles */}
      <section className="mb-8">
        <p className="text-[11px] font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--text3)" }}>
          Plantilles disponibles
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "Comunicat oficial", href: "/designs/new?template=comunicat-oficial" },
            { label: "Dia de partit",     href: "/designs/new?template=matchday" },
            { label: "Nou fitxatge",      href: "/designs/new?template=fitxatge" },
            { label: "Convocatòria",      href: "/designs/new?template=convocatoria" },
          ].map((t) => (
            <Link key={t.label} href={t.href} className="card-interactive p-4 text-center">
              <div className="mx-auto mb-2.5 flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: "var(--bg2)" }}>
                <LayoutTemplate className="h-4 w-4" style={{ color: "var(--brand)" }} />
              </div>
              <p className="text-xs font-medium leading-tight" style={{ color: "var(--text)" }}>{t.label}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Banner IA */}
      <section>
        <div
          className="flex items-center gap-4 rounded-[var(--radius-lg)] p-5"
          style={{
            background: "linear-gradient(135deg, var(--gold-dim) 0%, rgba(200,168,75,.04) 100%)",
            border: "1px solid var(--gold-dim)",
          }}
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ background: "var(--gold-dim)" }}>
            <Sparkles className="h-5 w-5" style={{ color: "var(--gold)" }} />
          </div>
          <div>
            <p className="text-sm font-semibold" style={{ color: "var(--text)" }}>
              Generació de contingut amb IA
            </p>
            <p className="text-xs mt-0.5" style={{ color: "var(--text2)" }}>
              Descriu el disseny que necessites i la IA omplirà el text automàticament.
            </p>
          </div>
        </div>
      </section>

    </div>
  )
}
