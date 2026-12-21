const STACK = [
  {
    label: "Interfaz",
    items: "Next.js, React, TypeScript, Tailwind CSS, shadcn/ui, Tiptap",
  },
  {
    label: "Datos y servidor",
    items: "Supabase, PostgreSQL con RLS, Node.js, Vercel, Stripe",
  },
  {
    label: "Móvil",
    items: "Flutter, Firebase",
  },
  {
    label: "IA",
    items:
      "Vercel AI SDK, Claude, Gemini, MCP, prompt caching, visión y transcripción",
  },
  {
    label: "Mensajería",
    items: "WhatsApp Cloud API, colas con reintentos, tiempo real, FFmpeg",
  },
  {
    label: "Ciencia de datos",
    items: "Python, pandas, scikit-learn, algoritmos genéticos",
  },
] as const;

export function StackStrip() {
  return (
    <section className="border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-6 sm:py-28 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <h2 className="text-[clamp(1.9rem,4vw,3rem)] leading-[1.08] font-semibold text-balance">
          Con qué trabajo
        </h2>
        <dl className="space-y-6">
          {STACK.map((group) => (
            <div
              key={group.label}
              className="grid gap-1 sm:grid-cols-[11rem_1fr] sm:gap-6"
            >
              <dt className="font-semibold">{group.label}</dt>
              <dd className="leading-relaxed text-muted-foreground">
                {group.items}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
