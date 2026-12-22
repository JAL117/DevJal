import { ImageResponse } from "next/og";
import { readLocale, type LocaleParams } from "@/lib/locale-params";
import { siteConfig } from "@/lib/site-config";

export const alt = siteConfig.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const TEXT = {
  es: { headline: "Construyo productos con IA de punta a punta.", place: "en" },
  en: { headline: "I build AI products end to end.", place: "in" },
};

export default async function OpenGraphImage({ params }: LocaleParams) {
  const lang = await readLocale(params);
  const t = TEXT[lang];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0b0a1a",
          color: "#eceafb",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 34 }}>
          <div
            style={{
              width: 36,
              height: 36,
              marginRight: 20,
              borderRadius: 18,
              background: "#a78bfa",
            }}
          />
          {siteConfig.name}
        </div>
        <div style={{ fontSize: 96, lineHeight: 1.05, letterSpacing: -2 }}>
          {t.headline}
        </div>
        <div style={{ fontSize: 32, color: "#aaa5cd" }}>
          {`${siteConfig.role[lang]} ${t.place} ${siteConfig.location[lang]}`}
        </div>
      </div>
    ),
    size,
  );
}
