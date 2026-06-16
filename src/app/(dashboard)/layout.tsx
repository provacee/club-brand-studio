import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { CLUB } from "@/config/club"
import Image from "next/image"
import {
  LayoutDashboard,
  Plus,
  LayoutTemplate,
  GalleryHorizontalEnd,
  FolderOpen,
  FileImage,
  LogOut,
} from "lucide-react"

const NAV = [
  { href: "/dashboard",      label: "Inici",            icon: LayoutDashboard },
  { href: "/templates",      label: "Crear disseny",    icon: Plus },
  { href: "/templates",      label: "Plantilles",       icon: LayoutTemplate },
  { href: "/presentations",  label: "Presentacions",    icon: GalleryHorizontalEnd },
  { href: "/resources",      label: "Recursos",         icon: FolderOpen },
  { href: "/designs",        label: "Els meus dissenys",icon: FileImage },
]

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/login")

  return (
    <div className="flex min-h-screen" style={{ background: "var(--bg-body)" }}>

      {/* Sidebar */}
      <aside
        className="w-56 shrink-0 flex flex-col"
        style={{
          background: "var(--brand-dark)",
          borderRight: "1px solid rgba(255,255,255,.06)",
        }}
      >
        {/* Capçalera */}
        <div
          className="flex items-center gap-3 px-4 py-4"
          style={{ borderBottom: "1px solid rgba(255,255,255,.06)" }}
        >
          <div className="relative h-8 w-8 shrink-0">
            <Image
              src="/brand/logos/escut-principal.svg"
              alt="CE Europa"
              fill
              className="object-contain"
            />
          </div>
          <div className="min-w-0">
            <p
              className="text-xs font-bold tracking-wide truncate"
              style={{ color: "rgba(255,255,255,.9)", fontFamily: "var(--font-display)" }}
            >
              {CLUB.shortName}
            </p>
            <p className="text-[10px]" style={{ color: "rgba(255,255,255,.35)" }}>
              Estudi de disseny
            </p>
          </div>
        </div>

        {/* Navegació */}
        <nav className="flex-1 px-2 py-3 space-y-0.5">
          {NAV.map(({ href, label, icon: Icon }) => (
            <Link key={label} href={href} className="nav-item">
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span>{label}</span>
            </Link>
          ))}
        </nav>

        {/* Peu */}
        <div
          className="px-2 py-3 space-y-1"
          style={{ borderTop: "1px solid rgba(255,255,255,.06)" }}
        >
          <p className="px-3 text-[10px] truncate pb-1" style={{ color: "rgba(255,255,255,.25)" }}>
            {user.email}
          </p>
          <form action="/api/auth/signout" method="POST">
            <button type="submit" className="nav-item">
              <LogOut className="h-3.5 w-3.5" />
              Tanca sessió
            </button>
          </form>
        </div>
      </aside>

      {/* Contingut */}
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  )
}
