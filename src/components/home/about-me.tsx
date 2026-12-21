import Link from "next/link";
import { FadeIn } from "@/components/motion/fade-in";

export function AboutMe() {
  return (
    <section className="mx-auto grid max-w-6xl gap-8 px-5 pt-20 sm:px-6 sm:pt-28 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
      <FadeIn y={24}>
        <h2 className="text-[clamp(1.9rem,4vw,3rem)] leading-[1.08] font-semibold text-balance">
          Primero entiendo el problema
        </h2>
      </FadeIn>
      <FadeIn
        y={24}
        className="max-w-[62ch] space-y-5 text-lg leading-relaxed text-pretty text-muted-foreground"
      >
        <p>
          Me interesa más entender bien lo que hay que resolver que escoger las
          herramientas de moda. He trabajado en web, móvil, datos, machine
          learning y agentes de IA, y en cada cambio aprendí a moverme rápido y a
          adaptarme a lo que tocaba.
        </p>
        <p>
          Cuando no estoy construyendo, aprendo sobre algoritmos de optimización,
          leo sobre diseño de sistemas o ayudo a algún negocio local a
          digitalizar algo que todavía se hace en papel.
        </p>
        <Link
          href="/about"
          className="inline-block font-medium text-brand underline decoration-brand/40 underline-offset-4 hover:decoration-brand"
        >
          Conocer más sobre mí
        </Link>
      </FadeIn>
    </section>
  );
}
