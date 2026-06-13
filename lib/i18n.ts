export type Lang = "es" | "en" | "qu";

export const labels: Record<Lang, Record<string, string>> = {
  es: {
    title: "AI Spec Builder",
    subtitle: "De idea a especificación en segundos.",
    placeholder: "Describe tu idea de producto...",
    generate: "Generar Spec",
    regenerate: "Regenerar",
    export: "Exportar a Markdown",
    loading: "Generando...",
    spec_ready: "Especificación generada",
    vague_warning: "Tu idea es muy vaga. Por favor agrega más detalle sobre qué hace el producto, para quién y qué problema resuelve.",
    error: "Error al generar. Intenta de nuevo.",
    vision: "Visión del Producto",
    usuarios: "Usuarios y Casos de Uso",
    funcionalidades: "Funcionalidades",
    flujos: "Flujos de Usuario",
    arquitectura: "Arquitectura",
    no_funcionales: "Requisitos No Funcionales",
  },
  en: {
    title: "AI Spec Builder",
    subtitle: "From idea to specification in seconds.",
    placeholder: "Describe your product idea...",
    generate: "Generate Spec",
    regenerate: "Regenerate",
    export: "Export to Markdown",
    loading: "Generating...",
    spec_ready: "Specification ready",
    vague_warning: "Your idea is too vague. Please add more detail about what the product does, who it's for, and what problem it solves.",
    error: "Error generating spec. Please try again.",
    vision: "Product Vision",
    usuarios: "Users & Use Cases",
    funcionalidades: "Features",
    flujos: "User Flows",
    arquitectura: "Architecture",
    no_funcionales: "Non-Functional Requirements",
  },
  qu: {
    title: "AI Spec Builder",
    subtitle: "Yachayniykimanta specs integrosta upikillam.",
    placeholder: "Yachayniykita willaway...",
    generate: "Spec Ruway",
    regenerate: "Kutichiy",
    export: "Markdown-pi Lluqsichiy",
    loading: "Rurasqaña...",
    spec_ready: "Specs tukurirqan",
    vague_warning: "Yachayniyki anchata pisim. Astawan willaway imatam ruwan, pitaqmi, imatan allichan.",
    error: "Pantarisqa. Kutipaykuy.",
    vision: "Llamk'ay Qaway",
    usuarios: "Riqsiqkuna",
    funcionalidades: "Ruwaykuna",
    flujos: "Puriynin",
    arquitectura: "Arquitectura",
    no_funcionales: "Mana Ruway Requisitokuna",
  },
};

export const SECTION_KEYS = [
  "vision",
  "usuarios",
  "funcionalidades",
  "flujos",
  "arquitectura",
  "no_funcionales",
] as const;

export type SectionKey = typeof SECTION_KEYS[number];

export type Spec = Record<SectionKey, string>;
