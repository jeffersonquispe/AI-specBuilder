"use client";

import { useState } from "react";
import { type Spec, type Lang } from "@/lib/i18n";

interface SpecFormProps {
  onResult: (spec: Spec, idea: string) => void;
  lang?: Lang;
}

const translations = {
  es: {
    placeholder: "Describe tu idea de producto... Por ejemplo: una app para que freelancers gestionen sus facturas",
    buttonDefault: "Generar especificación",
    buttonLoading: "Generando...",
    defaultError: "Ocurrió un error al generar la especificación. Inténtalo de nuevo.",
    vagueError: "Tu idea es muy vaga. Por favor agrega más detalle sobre qué hace el producto, para quién y qué problema resuelve.",
  },
  en: {
    placeholder: "Describe your product idea... For example: an app for freelancers to manage their invoices",
    buttonDefault: "Generate specification",
    buttonLoading: "Generating...",
    defaultError: "An error occurred while generating the spec. Please try again.",
    vagueError: "Your idea is too vague. Please add more detail about what the product does, who it's for, and what problem it solves.",
  },
  qu: {
    placeholder: "Yachayniykita willaway... Kayhina: freelancers nisqakunapaq facturankuta allichanankupaq",
    buttonDefault: "Spec Ruway",
    buttonLoading: "Rurasqaña...",
    defaultError: "Pantarisqa spec ruwaypi. Kutipaykuy.",
    vagueError: "Yachayniyki anchata pisim. Astawan willaway imatam ruwan, pitaqmi, imatan allichan.",
  },
};

export default function SpecForm({ onResult, lang = "es" }: SpecFormProps) {
  const [idea, setIdea] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const t = translations[lang] ?? translations.es;

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!idea.trim() || loading) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idea }),
      });

      if (!res.ok) throw new Error(t.defaultError);

      const data: Spec = await res.json();

      if (data.vision === "__VAGUE__") {
        throw new Error(t.vagueError);
      }

      onResult(data, idea);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : t.defaultError);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="flex flex-col gap-4">
        <textarea
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          disabled={loading}
          placeholder={t.placeholder}
          rows={5}
          className="w-full resize-none rounded-xl border border-stone-200 bg-stone-50 p-4 font-body text-sm leading-relaxed text-stone-800 placeholder:text-stone-400 transition-all focus:border-violet-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-100 disabled:cursor-not-allowed disabled:opacity-60"
        />

        <div className="flex items-center justify-between gap-3">
          {/* Character hint */}
          <span className="text-xs text-stone-400">
            {idea.length > 0 ? `${idea.length} chars` : ""}
          </span>

          <button
            type="submit"
            disabled={loading || !idea.trim()}
            className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 font-display text-sm font-semibold text-white shadow-md shadow-violet-200 transition-all hover:bg-violet-700 hover:shadow-violet-300 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-stone-200 disabled:text-stone-400 disabled:shadow-none"
          >
            {loading ? (
              <>
                <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                <span>{t.buttonLoading}</span>
              </>
            ) : (
              <>
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
                <span>{t.buttonDefault}</span>
              </>
            )}
          </button>
        </div>

        {error && (
          <div className="flex items-start gap-2.5 rounded-xl bg-red-50 p-4 text-sm text-red-700 ring-1 ring-red-200">
            <svg className="mt-0.5 h-4 w-4 shrink-0 text-red-500" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z" clipRule="evenodd" />
            </svg>
            <span>{error}</span>
          </div>
        )}
      </div>
    </form>
  );
}
