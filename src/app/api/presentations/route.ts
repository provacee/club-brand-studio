import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { createClient } from "@/lib/supabase/server"

const TEMPLATE_SUBTYPE = "presentacio-lliure"

async function ensureTemplate() {
  return prisma.template.upsert({
    where: { subtype: TEMPLATE_SUBTYPE },
    update: {},
    create: {
      name: "Presentació",
      category: "PRESENTACIO",
      subtype: TEMPLATE_SUBTYPE,
      schema: {},
      width: 1280,
      height: 720,
    },
  })
}

export async function GET() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const template = await ensureTemplate()
  const designs = await prisma.design.findMany({
    where: { createdById: user.id, templateId: template.id },
    orderBy: { updatedAt: "desc" },
  })
  return NextResponse.json({ designs })
}

export async function POST(req: Request) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const body = await req.json()
  const template = await ensureTemplate()

  await prisma.user.upsert({
    where: { id: user.id },
    update: {},
    create: { id: user.id, email: user.email ?? "" },
  })

  const design = await prisma.design.create({
    data: {
      templateId: template.id,
      createdById: user.id,
      name: body.title || "Presentació sense títol",
      content: body.content ?? {},
    },
  })
  return NextResponse.json({ design })
}
