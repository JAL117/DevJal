"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { useLocale } from "@/components/i18n/locale-provider";
import { certifications, type Certification } from "@/data/experience";
import { localize } from "@/lib/i18n";

export function Certifications() {
  const items = localize<readonly Certification[]>(
    certifications,
    useLocale(),
  );

  return (
    <motion.ul
      className="grid gap-3 sm:grid-cols-2"
      initial="oculto"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      variants={{ visible: { transition: { staggerChildren: 0.07 } } }}
    >
      {items.map((item) => (
        <motion.li
          key={item.name}
          variants={{
            oculto: { opacity: 0, y: 20, rotate: -1.5 },
            visible: {
              opacity: 1,
              y: 0,
              rotate: 0,
              transition: { type: "spring", stiffness: 220, damping: 20 },
            },
          }}
          whileHover={{ y: -4 }}
          className="flex gap-3.5 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-brand"
        >
          <span
            aria-hidden
            className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-muted text-brand"
          >
            <Award className="size-5" />
          </span>
          <div className="leading-snug">
            <p className="font-medium text-pretty">{item.name}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {item.issuer}, {item.year}
            </p>
          </div>
        </motion.li>
      ))}
    </motion.ul>
  );
}
