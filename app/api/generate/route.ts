import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";

const SECTION_KEYS = [
  "vision",
  "usuarios",
  "funcionalidades",
  "flujos",
  "arquitectura",
  "no_funcionales",
] as const;

type SectionKey = typeof SECTION_KEYS[number];
type Spec = Record<SectionKey, string>;

const ERROR_SPEC: Spec = SECTION_KEYS.reduce(
  (acc, k) => ({ ...acc, [k]: "Error al generar esta sección." }),
  {} as Spec
);

const SYSTEM_PROMPT = `Eres un redactor experto de especificaciones de software.
Dado una idea de producto, responde ÚNICAMENTE con un objeto JSON válido (sin markdown,  sin texto extra) con exactamente estas 6 claves:
{
  "vision": "...",
  "usuarios": "...",
  "funcionalidades": "...",
  "flujos": "...",
  "arquitectura": "...",
  "no_funcionales": "..."
}
Cada valor es un string en formato markdown.
Reglas:
- Si la idea es demasiado vaga para producir una especificación útil, devuelve vision = "__VAGUE__" y las demás claves como strings vacíos.
- Siempre devuelve las 6 claves aunque alguna sección falle..`;

function buildPrompt(idea: string, section?: string): string {
  if (section) {
    return `Regenera SOLO la sección "${section}" del spec para esta idea de producto:\n\n${idea}\n\nDevuelve el mismo JSON completo de 6 claves, pero solo actualiza la clave "${section}". Las demás pueden quedar como string vacío.`;
  }
  return `Idea de producto:\n\n${idea}`;
}

function parseSpec(raw: string): Spec {
  const cleaned = raw
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```\s*$/, "")
    .trim();
  const parsed = JSON.parse(cleaned);
  const spec = { ...ERROR_SPEC };
  for (const key of SECTION_KEYS) {
    if (typeof parsed[key] === "string") spec[key] = parsed[key];
  }
  return spec;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const idea: string = body.idea ?? "";
    const section: string | undefined = body.section;

    if (!idea.trim()) {
      return NextResponse.json({ error: "Idea vacía" }, { status: 400 });
    }

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "GROQ_API_KEY no configurada" }, { status: 500 });
    }

    const model = process.env.GROQ_MODEL ?? "llama-3.3-70b-versatile";
    const groq = new Groq({ apiKey });

    const completion = await groq.chat.completions.create({
      model,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: buildPrompt(idea, section) },
      ],
      response_format: { type: "json_object" },
      temperature: 0.7,
    });

    const raw = completion.choices[0]?.message?.content ?? "";

    let spec: Spec;
    try {
      spec = parseSpec(raw);
    } catch {
      spec = ERROR_SPEC;
    }

    return NextResponse.json(spec);
  } catch (err) {
    console.error("[/api/generate]", err);
    return NextResponse.json(ERROR_SPEC, { status: 500 });
  }
}
