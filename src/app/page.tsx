import Link from "next/link"
import Image from "next/image"
import { CLUB } from "@/config/club"

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6" style={{ background: "var(--bg-body)" }}>
      <div className="max-w-md text-center">

        <div className="relative mx-auto mb-6 h-24 w-24">
          <Image src="/brand/logos/escut-principal.svg" alt="CE Europa" fill className="object-contain" priority />
        </div>

        <p className="text-[11px] font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--text3)" }}>
          {CLUB.name}
        </p>
        <h1
          className="text-5xl mb-4"
          style={{ color: "var(--text)", fontFamily: "var(--font-display)", letterSpacing: ".02em" }}
        >
          Estudi de disseny
        </h1>
        <p className="text-sm leading-relaxed mb-10" style={{ color: "var(--text3)" }}>
          Crea cartells, comunicats i publicacions amb la identitat visual oficial del club.
          Sense coneixements de disseny.
        </p>

        <div className="flex gap-3 justify-center">
          <Link href="/login" className="btn-primary">Inicia sessió</Link>
          <Link href="/register" className="btn-secondary">Crea un accés</Link>
        </div>

      </div>
    </main>
  )
}
