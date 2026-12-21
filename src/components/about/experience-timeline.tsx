"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useLocale } from "@/components/i18n/locale-provider";
import { experience, type Experience } from "@/data/experience";
import { localeHref, localize } from "@/lib/i18n";

const EASE = [0.22, 1, 0.36, 1] as const;

/** La línea se llena conforme se baja, y cada puesto se enciende al llegar. */
export function ExperienceTimeline() {
  const lang = useLocale();
  const jobs = localize<readonly Experience[]>(experience, lang);
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.65", "end 0.65"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });

  return (
    <ol ref={ref} className="relative">
      <span
        aria-hidden
        className="absolute top-3 bottom-0 left-[9px] w-0.5 bg-border lg:left-[calc(17rem+9px)]"
      >
        <motion.span
          className="absolute inset-0 origin-top bg-linear-to-b from-electric to-brand"
          style={{ scaleY }}
        />
      </span>
      {jobs.map((job) => (
        <li
          key={job.company}
          className="relative pb-16 pl-11 last:pb-0 lg:grid lg:grid-cols-[17rem_1fr] lg:pl-0"
        >
          <motion.span
            aria-hidden
            className="absolute top-1.5 left-0 size-5 rounded-full border-[3px] border-brand bg-background lg:left-[17rem]"
            initial={{ scale: 0.5, backgroundColor: "var(--background)" }}
            whileInView={{ scale: 1, backgroundColor: "var(--brand)" }}
            viewport={{ once: true, margin: "0px 0px -35% 0px" }}
            transition={{ type: "spring", stiffness: 320, damping: 16 }}
          />
          <div className="lg:sticky lg:top-24 lg:self-start lg:pr-10">
            <p className="font-medium">{job.period}</p>
            <p className="mt-0.5 text-[15px] text-muted-foreground">{job.mode}</p>
          </div>
          <motion.div
            className="mt-4 max-w-[65ch] lg:mt-0 lg:pl-14"
            initial="oculto"
            whileInView="visible"
            viewport={{ once: true, margin: "0px 0px -20% 0px" }}
            variants={{ visible: { transition: { staggerChildren: 0.07 } } }}
          >
            <motion.div variants={RISE}>
              <h3 className="text-3xl leading-tight font-semibold">
                {job.company}
              </h3>
              <p className="mt-1 text-muted-foreground">{job.role}</p>
              <p className="mt-4 text-lg leading-relaxed text-pretty">
                {job.summary}
              </p>
            </motion.div>
            <ul className="mt-5 space-y-2.5 leading-relaxed text-muted-foreground">
              {job.points.map((point) => (
                <motion.li
                  key={point}
                  variants={RISE}
                  className="relative pl-6 text-pretty before:absolute before:top-[0.55em] before:left-0 before:size-2 before:rounded-full before:bg-electric"
                >
                  {point}
                </motion.li>
              ))}
            </ul>
            {job.href ? (
              <motion.div variants={RISE}>
                <Link
                  href={localeHref(job.href, lang)}
                  className="mt-6 inline-block font-medium text-brand underline decoration-brand/40 underline-offset-4 hover:decoration-brand"
                >
                  {lang === "es" ? "Ver cómo funciona" : "See how it works"}
                </Link>
              </motion.div>
            ) : null}
          </motion.div>
        </li>
      ))}
    </ol>
  );
}

const RISE = {
  oculto: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};
