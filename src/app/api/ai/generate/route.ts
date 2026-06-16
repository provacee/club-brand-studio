import { NextRequest, NextResponse } from "next/server"
import Anthropic from "@anthropic-ai/sdk"
import { createClient } from "@/lib/supabase/server"
import { CLUB, COLORS } from "@/config/club"
import type { AIGenerateRequest } from "@/types"

const anthropic = new Anthropic()

export async function POST(req: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const body: AIGenerateRequest = await req.json()
  const { prompt, templateSubtype, slots } = body

  const editableSlots = slots.filter((s) => s.editable)

  const systemPrompt = `Ets l'assistent de comunicació del ${CLUB.name}, un club esportiu de ${CLUB.city} fundat l'any ${CLUB.founded}.
La teva tasca és generar contingut per a peces de comunicació visual del club.
Colors corporatius: blau (#${COLORS.primary}), blanc (#${COLORS.secondary}), or (#${COLORS.accent}).
Tipus de plantilla: ${templateSubtype}.
Retorna un JSON amb els valors per als slots editables.
El contingut ha de ser professional, concís i adequat per al context esportiu català.
Tots els textos en català.`

  const userMessage = `Genera el contingut per a aquesta peça: "${prompt}"

Slots que has d'omplir:
${editableSlots.map((s) => `- ${s.id} (${s.label}): màx ${s.maxLength ?? 200} caràcters. Exemple: "${s.placeholder ?? ""}"`).join("\n")}

Retorna ÚNICAMENT un JSON vàlid amb format: { "slot_id": "valor", ... }`

  const message = await anthropic.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 1024,
    system: systemPrompt,
    messages: [{ role: "user", content: userMessage }],
  })

  const text = message.content[0].type === "text" ? message.content[0].text : ""

  try {
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    const content = jsonMatch ? JSON.parse(jsonMatch[0]) : {}
    return NextResponse.json({ content })
  } catch {
    return NextResponse.json({ error: "Error parsejant la resposta de la IA" }, { status: 500 })
  }
}
