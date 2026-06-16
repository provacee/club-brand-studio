"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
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
    <div className="flex min-h-screen items-center justify-center px-4" style={{ background: "var(--bg-body)" }}>
      <div className="w-full max-w-sm">

        {/* Logo */}
        <div className="mb-8 flex flex-col items-center gap-3">
          <div className="relative h-16 w-16">
            <Image src="/brand/logos/escut-principal.svg" alt="CE Europa" fill className="object-contain" />
          </div>
          <div className="text-center">
            <h1 className="text-2xl tracking-wide" style={{ color: "var(--text)", fontFamily: "var(--font-display)" }}>
              CE Europa
            </h1>
            <p className="text-xs mt-0.5" style={{ color: "var(--text3)" }}>Estudi de disseny</p>
          </div>
        </div>

        {/* Card */}
        <div className="rounded-[var(--radius-lg)] p-6" style={{ background: "var(--bg)", border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)" }}>
          <h2 className="text-base font-semibold mb-5" style={{ color: "var(--text)" }}>Inicia sessió</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--text2)" }}>
                Correu electrònic
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                placeholder="marc@ceeuropa.cat"
                className="input-base"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--text2)" }}>
                Contrasenya
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
                placeholder="••••••••"
                className="input-base"
              />
            </div>

            {error && (
              <div className="rounded-[var(--radius)] px-3 py-2.5 text-xs" style={{ background: "var(--red-dim)", color: "var(--red)" }}>
                {error}
              </div>
            )}

            <button type="submit" disabled={loading} className="btn-primary w-full">
              {loading ? "Entrant..." : "Entra"}
            </button>
          </form>
        </div>

        <p className="mt-5 text-center text-xs" style={{ color: "var(--text3)" }}>
          No tens accés?{" "}
          <Link href="/register" className="font-semibold" style={{ color: "var(--brand)" }}>
            Registra&apos;t
          </Link>
        </p>
      </div>
    </div>
  )
}
