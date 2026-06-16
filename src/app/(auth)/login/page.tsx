"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import Image from "next/image"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    const supabase = createClient()
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      setError("Credencials incorrectes. Torna-ho a intentar.")
      setLoading(false)
      return
    }
    router.push("/dashboard")
    router.refresh()
  }

  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center px-4"
      style={{ background: "var(--brand)" }}
    >
      <div className="w-full max-w-sm">

        {/* Escut i wordmark */}
        <div className="mb-10 flex flex-col items-center gap-4">
          <div className="relative h-16 w-16">
            <Image src="/brand/logos/escut-principal.svg" alt="CE Europa" fill className="object-contain" />
          </div>
          <div className="text-center">
            <h1
              className="text-3xl leading-none"
              style={{ color: "#fff", fontFamily: "var(--font-display)", letterSpacing: ".02em" }}
            >
              EUROPA<br />COMUNICACIÓ
            </h1>
            <p
              className="text-[11px] font-semibold uppercase tracking-widest mt-3"
              style={{ color: "rgba(255,255,255,.55)" }}
            >
              Eina de comunicació · CE Europa
            </p>
          </div>
        </div>

        {/* Targeta d'accés */}
        <div
          className="rounded-[var(--radius-lg)] p-6"
          style={{ background: "var(--brand-dark)", border: "1px solid rgba(255,255,255,.08)", boxShadow: "var(--shadow)" }}
        >
          <h2 className="text-sm font-semibold mb-1" style={{ color: "#fff" }}>Accés</h2>
          <p className="text-xs mb-5" style={{ color: "rgba(255,255,255,.4)" }}>Introdueix les teves credencials</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                className="block text-[10px] font-semibold uppercase tracking-widest mb-1.5"
                style={{ color: "rgba(255,255,255,.45)" }}
              >
                Correu electrònic
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                className="w-full rounded-[var(--radius)] px-3 py-2.5 text-sm outline-none"
                style={{ background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.1)", color: "#fff" }}
              />
            </div>
            <div>
              <label
                className="block text-[10px] font-semibold uppercase tracking-widest mb-1.5"
                style={{ color: "rgba(255,255,255,.45)" }}
              >
                Contrasenya
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
                className="w-full rounded-[var(--radius)] px-3 py-2.5 text-sm outline-none"
                style={{ background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.1)", color: "#fff" }}
              />
            </div>

            {error && (
              <div className="rounded-[var(--radius)] px-3 py-2.5 text-xs" style={{ background: "rgba(224,51,79,.15)", color: "#ff8a9b" }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-[var(--radius)] py-2.5 text-sm font-semibold flex items-center justify-center gap-2"
              style={{ background: "#fff", color: "var(--brand)" }}
            >
              {loading ? "Entrant…" : "Entra →"}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
