"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { createClient } from "@/lib/supabase/client"
import Image from "next/image"

export default function RegisterPage() {
  const router = useRouter()
  const [form, setForm] = useState({ name: "", email: "", password: "" })
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    const supabase = createClient()
    const { error: authError } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: { data: { name: form.name } },
    })
    if (authError) {
      setError(authError.message)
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
          <h2 className="text-base font-semibold mb-5" style={{ color: "var(--text)" }}>Crea el teu accés</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {[
              { name: "name" as const,     label: "Nom",              type: "text",     placeholder: "Marc García",       autoComplete: "name" },
              { name: "email" as const,    label: "Correu electrònic", type: "email",   placeholder: "marc@ceeuropa.cat", autoComplete: "email" },
              { name: "password" as const, label: "Contrasenya",       type: "password", placeholder: "Mínim 8 caràcters", autoComplete: "new-password" },
            ].map(({ name, label, type, placeholder, autoComplete }) => (
              <div key={name}>
                <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--text2)" }}>
                  {label}
                </label>
                <input
                  name={name}
                  type={type}
                  value={form[name]}
                  onChange={handleChange}
                  required
                  minLength={name === "password" ? 8 : undefined}
                  autoComplete={autoComplete}
                  placeholder={placeholder}
                  className="input-base"
                />
              </div>
            ))}

            {error && (
              <div className="rounded-[var(--radius)] px-3 py-2.5 text-xs" style={{ background: "var(--red-dim)", color: "var(--red)" }}>
                {error}
              </div>
            )}

            <button type="submit" disabled={loading} className="btn-primary w-full">
              {loading ? "Creant accés..." : "Crea el compte"}
            </button>
          </form>
        </div>

        <p className="mt-5 text-center text-xs" style={{ color: "var(--text3)" }}>
          Ja tens compte?{" "}
          <Link href="/login" className="font-semibold" style={{ color: "var(--brand)" }}>
            Inicia sessió
          </Link>
        </p>
      </div>
    </div>
  )
}
