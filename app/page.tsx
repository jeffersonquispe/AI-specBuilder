"use client";

import { useState } from "react";
import { labels, SECTION_KEYS, type Lang, type Spec, type SectionKey } from "@/lib/i18n";
import SpecForm from "@/components/SpecForm";

const EMPTY_SPEC: Spec = {
  vision: "",
  usuarios: "",
  funcionalidades: "",
  flujos: "",
  arquitectura: "",
  no_funcionales: "",
};

export default function Home() {
  const [lang, setLang] = useState<Lang>("es");
  const [idea, setIdea] = useState("");
  const [spec, setSpec] = useState<Spec | null>(null);
  const [regenLoading, setRegenLoading] = useState<SectionKey | null>(null);
  const [error, setError] = useState<string | null>(null);

  const t = labels[lang];

  async function handleRegenerate(section: SectionKey) {
    if (!idea.trim() || !spec) return;
    setRegenLoading(section);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idea, section }),
      });
      const data: Spec = await res.json();
      setSpec((prev) => ({ ...(prev ?? EMPTY_SPEC), [section]: data[section] }));
    } catch {
      setError(t.error);
    } finally {
      setRegenLoading(null);
    }
  }

  function handleSectionChange(section: SectionKey, value: string) {
    setSpec((prev) => ({ ...(prev ?? EMPTY_SPEC), [section]: value }));
  }

  function handleExport() {
    if (!spec) return;
    const sections = SECTION_KEYS.map(
      (key) => `## ${t[key]}\n\n${spec[key].trim()}`
    );
    const content = `# ${t.title}\n\n${sections.join("\n\n---\n\n")}\n`;
    const blob = new Blob([content], { type: "text/markdown; charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "spec.md";
    a.click();
    URL.revokeObjectURL(url);
  }

  const isVague = spec?.vision === "__VAGUE__";

  return (
    <div className="min-h-screen bg-stone-100">
      {/* Sticky header */}
      <header className="sticky top-0 z-10 border-b border-stone-200 bg-stone-100/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-violet-600" />
            <span className="font-display text-sm font-semibold tracking-tight text-stone-900">
              {t.title}
            </span>
          </div>
          <div className="flex gap-0.5">
            {(["es", "en", "qu"] as Lang[]).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold tracking-wider transition-all ${
                  lang === l
                    ? "bg-violet-600 text-white shadow-sm"
                    : "text-stone-500 hover:bg-stone-200 hover:text-stone-800"
                }`}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-12">
        {/* Hero — visible before spec is generated */}
        {!spec && (
          <div className="mb-10 text-center">
            <h1 className="font-display text-[2rem] font-semibold leading-tight tracking-tight text-stone-800 sm:text-4xl">
              {t.subtitle}
            </h1>
            <p className="mt-3 text-sm text-stone-500">
              {lang === "es" && "Pega tu idea abajo y obtén las 6 secciones de tu spec al instante."}
              {lang === "en" && "Paste your idea below and get all 6 spec sections instantly."}
              {lang === "qu" && "Yachayniykita churay, 6 specs sectionkunata upikillam."}
            </p>
          </div>
        )}

        {/* Idea input */}
        <SpecForm
          onResult={(generatedSpec, usedIdea) => {
            setSpec(generatedSpec);
            setIdea(usedIdea);
          }}
          lang={lang}
        />

        {/* Error */}
        {error && (
          <div className="mt-6 flex items-start gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-700 ring-1 ring-red-200">
            <svg className="mt-0.5 h-4 w-4 shrink-0 text-red-500" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z" clipRule="evenodd" />
            </svg>
            <span>{error}</span>
          </div>
        )}

        {/* Vague warning */}
        {isVague && (
          <div className="mt-6 flex items-start gap-3 rounded-xl bg-amber-50 p-4 text-sm text-amber-800 ring-1 ring-amber-200">
            <svg className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495zM10 5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 5zm0 9a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
            </svg>
            <span>{t.vague_warning}</span>
          </div>
        )}

        {/* Spec sections */}
        {spec && !isVague && (
          <>
            {/* Section divider */}
            <div className="mt-12 mb-6 flex items-center gap-4">
              <div className="h-px flex-1 bg-stone-300" />
              <span className="font-display text-[10px] font-bold uppercase tracking-[0.15em] text-stone-400">
                {t.spec_ready}
              </span>
              <div className="h-px flex-1 bg-stone-300" />
            </div>

            <div className="space-y-3">
              {SECTION_KEYS.map((key, index) => (
                <div
                  key={key}
                  className="animate-fade-in-up overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm"
                  style={{ animationDelay: `${index * 55}ms` }}
                >
                  {/* Card header with violet left accent */}
                  <div className="flex items-center justify-between border-l-[3px] border-violet-500 bg-stone-50/60 px-4 py-2.5">
                    <div className="flex items-center gap-3">
                      <span className="font-display text-[10px] font-bold tabular-nums text-violet-400">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h2 className="font-display text-sm font-semibold text-stone-800">
                        {t[key]}
                      </h2>
                    </div>
                    <button
                      onClick={() => handleRegenerate(key)}
                      disabled={regenLoading === key}
                      className="flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium text-stone-400 ring-1 ring-stone-200 transition-all hover:text-violet-600 hover:ring-violet-300 disabled:opacity-40"
                    >
                      {regenLoading === key ? (
                        <svg className="h-3 w-3 animate-spin" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                      ) : (
                        <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M1 4v6h6M23 20v-6h-6" />
                          <path d="M20.49 9A9 9 0 005.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 013.51 15" />
                        </svg>
                      )}
                      <span>{t.regenerate}</span>
                    </button>
                  </div>

                  {/* Textarea body */}
                  <div className="border-l-[3px] border-violet-500 px-4 py-3">
                    <textarea
                      className="w-full rounded-lg border border-stone-200 bg-stone-50 p-3 font-body text-sm leading-relaxed text-stone-700 focus:border-violet-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-100 transition-all resize-none"
                      rows={6}
                      value={spec[key]}
                      onChange={(e) => handleSectionChange(key, e.target.value)}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Export button */}
            <div className="mt-8 flex justify-center">
              <button
                onClick={handleExport}
                className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 font-display text-sm font-semibold text-white shadow-lg shadow-violet-200 transition-all hover:bg-violet-700 hover:shadow-violet-300 active:scale-[0.98]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                {t.export}
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
