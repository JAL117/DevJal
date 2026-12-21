import Image from "next/image";
import type { Locale } from "@/lib/i18n";

const ALT = {
  es: "José Alberto Morales, con lentes y sudadera azul, sonriendo de noche.",
  en: "José Alberto Morales, wearing glasses and a blue hoodie, smiling at night.",
};

/** El retrato se descubre de abajo hacia arriba mientras el marco se dibuja detrás. */
export function Portrait({ lang }: { lang: Locale }) {
  return (
    <div className="group relative mx-auto w-full max-w-72 sm:max-w-sm lg:mr-0">
      <svg
        aria-hidden
        className="absolute inset-0 size-full translate-x-4 translate-y-4 overflow-visible transition-transform duration-500 ease-out group-hover:translate-x-6 group-hover:translate-y-6"
      >
        <defs>
          <linearGradient id="marco" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--electric)" />
            <stop offset="1" stopColor="var(--brand)" />
          </linearGradient>
        </defs>
        <rect
          width="100%"
          height="100%"
          rx="28"
          pathLength={100}
          fill="none"
          stroke="url(#marco)"
          strokeWidth="2.5"
          strokeDasharray="100"
          className="marco"
        />
      </svg>
      <div className="retrato relative overflow-hidden rounded-[1.75rem] shadow-2xl shadow-brand/25">
        <Image
          src="/jose-alberto/retrato.jpg"
          width={844}
          height={1055}
          alt={ALT[lang]}
          sizes="(min-width: 640px) 384px, 288px"
          loading="eager"
          fetchPriority="high"
          className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
    </div>
  );
}
