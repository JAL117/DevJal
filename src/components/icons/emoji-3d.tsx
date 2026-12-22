import Image from "next/image";
import { cn } from "@/lib/utils";

/** Fluent Emoji 3D de Microsoft (MIT); la licencia está en `public/emoji`. */
export type EmojiName =
  | "bar-chart"
  | "building-construction"
  | "compass"
  | "convenience-store"
  | "graduation-cap"
  | "hot-beverage"
  | "laptop"
  | "money-with-wings"
  | "pill"
  | "robot"
  | "shield";

/** Decorativo: el texto de al lado ya dice lo mismo. */
export function Emoji3D({
  name,
  size,
  className,
}: {
  name: EmojiName;
  size: number;
  className?: string;
}) {
  return (
    <Image
      src={`/emoji/${name}.png`}
      width={256}
      height={256}
      alt=""
      aria-hidden
      sizes={`${size}px`}
      style={{ width: size, height: size }}
      className={cn("shrink-0 select-none", className)}
    />
  );
}
