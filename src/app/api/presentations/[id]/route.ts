import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { createClient } from "@/lib/supabase/server"

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { id } = await params
  const design = await prisma.design.findUnique({ where: { id } })
  if (!design || design.createdById !== user.id) {
    return NextResponse.json({ error: "No trobat" }, { status: 404 })
  }
  return NextResponse.json({ design })
}

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { id } = await params
  const existing = await prisma.design.findUnique({ where: { id } })
  if (!existing || existing.createdById !== user.id) {
    return NextResponse.json({ error: "No trobat" }, { status: 404 })
  }

  const body = await req.json()
  const design = await prisma.design.update({
    where: { id },
    data: {
      name: body.title ?? existing.name,
      content: body.content ?? existing.content,
    },
  })
  return NextResponse.json({ design })
}
