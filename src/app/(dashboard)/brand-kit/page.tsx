import { BRAND_KIT, CLUB, COLORS, LOGOS, FONTS } from "@/config/club"
import Image from "next/image"
import { Lock } from "lucide-react"

function Swatch({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="h-12 w-12 rounded-xl"
        style={{
          background: color,
          border: color === "#FFFFFF" ? "1px solid var(--border)" : "none",
          boxShadow: "var(--shadow-xs)",
        }}
      />
      <span className="text-[10px] font-mono" style={{ color: "var(--text3)" }}>{color}</span>
      <span className="text-[11px] font-medium" style={{ color: "var(--text2)" }}>{label}</span>
    </div>
  )
}

function LogoBox({ label, src }: { label: string; src: string }) {
  return (
    <div
      className="flex flex-col items-center gap-2 rounded-[var(--radius)] p-4"
      style={{ background: "var(--bg2)", border: "1px solid var(--border)" }}
    >
      <div className="relative h-16 w-16">
        <Image src={src} alt={label} fill className="object-contain" />
      </div>
      <span className="text-[11px] text-center" style={{ color: "var(--text3)" }}>{label}</span>
    </div>
  )
}

export default function BrandKitPage() {
  return (
    <div className="p-8 max-w-3xl mx-auto">

      {/* Capçalera */}
      <div className="mb-8 flex items-start justify-between">
        <div>
          <h1
            className="text-3xl mb-1"
            style={{ color: "var(--text)", fontFamily: "var(--font-display)" }}
          >
            Brand Kit
          </h1>
          <p className="text-sm" style={{ color: "var(--text3)" }}>
            {CLUB.name} · Identitat visual oficial
          </p>
        </div>
        <div
          className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium"
          style={{
            background: "var(--bg2)",
            border: "1px solid var(--border)",
            color: "var(--text3)",
          }}
        >
          <Lock className="h-3 w-3" />
          Només lectura
        </div>
      </div>

      {/* Colors */}
      <section className="mb-8">
        <div
          className="rounded-[var(--radius-lg)] p-6"
          style={{ background: "var(--bg)", border: "1px solid var(--border)", boxShadow: "var(--shadow-xs)" }}
        >
          <p className="text-[11px] font-semibold uppercase tracking-widest mb-5" style={{ color: "var(--text3)" }}>
            Colors corporatius
          </p>
          <div className="flex flex-wrap gap-6">
            <Swatch color={COLORS.primary}   label="Blau nit" />
            <Swatch color={COLORS.secondary} label="Blanc" />
            <Swatch color={COLORS.accent}    label="Or" />
            <Swatch color={COLORS.dark}      label="Blau fosc" />
            <Swatch color={COLORS.light}     label="Blau clar" />
          </div>
        </div>
      </section>

      {/* Logos */}
      <section className="mb-8">
        <div
          className="rounded-[var(--radius-lg)] p-6"
          style={{ background: "var(--bg)", border: "1px solid var(--border)", boxShadow: "var(--shadow-xs)" }}
        >
          <p className="text-[11px] font-semibold uppercase tracking-widest mb-5" style={{ color: "var(--text3)" }}>
            Logos i escuts
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            <LogoBox label="Escut principal"     src={LOGOS.escutPrincipal} />
            <LogoBox label="Monocrom blau"       src={LOGOS.escutMonocromBlau} />
            <LogoBox label="Monocrom blanc"      src={LOGOS.escutMonocromBlanc} />
            <LogoBox label="Horitzontal"         src={LOGOS.logotipHoritzontal} />
            <LogoBox label="Vertical"            src={LOGOS.logotipVertical} />
          </div>
          <p className="mt-3 text-[11px]" style={{ color: "var(--text3)" }}>
            Fitxers a{" "}
            <code
              className="rounded px-1 py-0.5 text-[10px]"
              style={{ background: "var(--bg2)", color: "var(--brand)" }}
            >
              /public/brand/logos/
            </code>
          </p>
        </div>
      </section>

      {/* Tipografies */}
      <section className="mb-8">
        <div
          className="rounded-[var(--radius-lg)] p-6"
          style={{ background: "var(--bg)", border: "1px solid var(--border)", boxShadow: "var(--shadow-xs)" }}
        >
          <p className="text-[11px] font-semibold uppercase tracking-widest mb-5" style={{ color: "var(--text3)" }}>
            Tipografies
          </p>
          <div className="space-y-4">
            <div
              className="rounded-[var(--radius)] p-4"
              style={{ background: "var(--bg2)", border: "1px solid var(--border)" }}
            >
              <p className="text-[10px] mb-2" style={{ color: "var(--text3)" }}>
                TITULARS — {FONTS.heading.family}
              </p>
              <p
                className="text-3xl"
                style={{ fontFamily: "var(--font-display)", color: "var(--brand)" }}
              >
                Club Esportiu Europa
              </p>
            </div>
            <div
              className="rounded-[var(--radius)] p-4"
              style={{ background: "var(--bg2)", border: "1px solid var(--border)" }}
            >
              <p className="text-[10px] mb-2" style={{ color: "var(--text3)" }}>
                COS — {FONTS.body.family} · {FONTS.body.weights.join(", ")}
              </p>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text2)" }}>
                El Club Esportiu Europa és una entitat esportiva fundada l&apos;any {CLUB.founded} a {CLUB.city}.
                La identitat visual reflecteix els valors de la institució i la seva arrelament al territori.
              </p>
            </div>
          </div>
          <p className="mt-3 text-[11px]" style={{ color: "var(--text3)" }}>
            Fitxers a{" "}
            <code
              className="rounded px-1 py-0.5 text-[10px]"
              style={{ background: "var(--bg2)", color: "var(--brand)" }}
            >
              /public/brand/fonts/
            </code>
          </p>
        </div>
      </section>

      {/* Referència de codi */}
      <section>
        <div
          className="rounded-[var(--radius-lg)] px-5 py-4 text-[11px] font-mono leading-relaxed"
          style={{ background: "#080f22", color: "#8898c4" }}
        >
          <span style={{ color: "#8898c4" }}>// src/config/club.ts</span><br />
          <span style={{ color: "#5c9aff" }}>export const</span>{" "}
          <span style={{ color: "var(--gold)" }}>BRAND_KIT</span> = {`{`}<br />
          {"  "}<span style={{ color: "#64c87c" }}>primaryColor</span>:{" "}
          <span style={{ color: "#f0a070" }}>&quot;{BRAND_KIT.primaryColor}&quot;</span>,<br />
          {"  "}<span style={{ color: "#64c87c" }}>accentColor</span>:{" "}
          <span style={{ color: "#f0a070" }}>&quot;{BRAND_KIT.accentColor}&quot;</span>,<br />
          {"  "}<span style={{ color: "#64c87c" }}>primaryFont</span>:{" "}
          <span style={{ color: "#f0a070" }}>&quot;{BRAND_KIT.primaryFont}&quot;</span>,<br />
          {"  "}<span style={{ color: "#64c87c" }}>secondaryFont</span>:{" "}
          <span style={{ color: "#f0a070" }}>&quot;{BRAND_KIT.secondaryFont}&quot;</span>,<br />
          {`}`}
        </div>
      </section>

    </div>
  )
}
