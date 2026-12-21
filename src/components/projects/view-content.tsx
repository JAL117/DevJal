import Image from "next/image";
import type { ProjectView } from "@/data/projects";
import { SCREENS, screenRatio } from "@/components/screens";
import type { GalleryItem } from "./project-gallery";

export const PROJECTS_NOTE = {
  es: "Capturas y recreaciones hechas a partir del código de cada proyecto, con datos de ejemplo.",
  en: "Screenshots and recreations made from each project's code, with sample data. The systems were built for Spanish-speaking users, so their screens are in Spanish.",
};

function ViewContent({ view, sizes }: { view: ProjectView; sizes: string }) {
  if ("screen" in view) {
    const Screen = SCREENS[view.screen];
    return <Screen />;
  }
  const { src, width, height, alt } = view.image;
  return (
    <Image
      src={src}
      width={width}
      height={height}
      alt={alt}
      sizes={sizes}
      className="h-auto w-full"
    />
  );
}

export function galleryItems(views: readonly ProjectView[]): GalleryItem[] {
  return views.map((view) => {
    const { id, title, caption, note } = view;
    const preview = <ViewContent view={view} sizes="640px" />;
    if ("screen" in view) {
      // Una pantalla recreada se ve nítida a cualquier tamaño: sirve la misma.
      const ratio = screenRatio(view.screen);
      return { id, title, caption, note, ratio, preview, full: preview };
    }
    return {
      id,
      title,
      caption,
      note,
      ratio: view.image.width / view.image.height,
      preview,
      full: (
        <ViewContent view={view} sizes="(min-width: 1200px) 1152px, 92vw" />
      ),
    };
  });
}
