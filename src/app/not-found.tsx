import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-24 sm:px-6 sm:py-32">
      <h1 className="max-w-[18ch] text-[clamp(2.4rem,6vw,4.25rem)] leading-[1.02] font-semibold text-balance">
        Esta página no existe.
      </h1>
      <p className="mt-6 max-w-[55ch] text-lg leading-relaxed text-muted-foreground">
        Puede que el enlace esté mal escrito o que la página haya cambiado de
        lugar.
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex h-12 items-center rounded-xl bg-brand px-5 font-medium text-brand-foreground transition-opacity hover:opacity-90"
        >
          Ir al inicio
        </Link>
        <Link
          href="/projects"
          className="inline-flex h-12 items-center rounded-xl border border-border bg-card px-5 font-medium transition-colors hover:bg-accent"
        >
          Ver proyectos
        </Link>
      </div>
    </div>
  );
}
