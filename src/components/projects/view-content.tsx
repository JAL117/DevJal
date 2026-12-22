import Image from "next/image";
import type { ReactNode } from "react";
import { getCoverViews, type Project, type ProjectView } from "@/data/projects";
import { SCREENS, screenRatio } from "@/components/screens";
import type { GalleryItem } from "./project-viewer";

export const PROJECTS_NOTE = {
  es: "Capturas y recreaciones hechas a partir del código de cada proyecto, con datos de ejemplo.",
  en: "Screenshots and recreations made from each project's code, with sample data. The systems were built for Spanish-speaking users, so their screens are in Spanish.",
};

type ViewOptions = {
  sizes: string;
  /** Arriba del pliegue: se pide antes que lo demás. */
  preload?: boolean;
  /** Dentro de una tarjeta el título ya nombra la imagen: el lector de pantalla la salta. */
  decorative?: boolean;
};

function ViewContent({
  view,
  sizes,
  preload = false,
  decorative = false,
}: { view: ProjectView } & ViewOptions) {
  if ("screen" in view) {
    const Screen = SCREENS[view.screen];
    return decorative ? (
      <div aria-hidden>
        <Screen />
      </div>
    ) : (
      <Screen />
    );
  }
  const { src, width, height, alt } = view.image;
  return (
    <Image
      src={src}
      width={width}
      height={height}
      alt={decorative ? "" : alt}
      sizes={sizes}
      preload={preload}
      className="h-auto w-full"
    />
  );
}

function viewRatio(view: ProjectView) {
  return "screen" in view
    ? screenRatio(view.screen)
    : view.image.width / view.image.height;
}

export function galleryItems(views: readonly ProjectView[]): GalleryItem[] {
  return views.map((view) => {
    const { id, title, caption, note } = view;
    const preview = <ViewContent view={view} sizes="640px" />;
    if ("screen" in view) {
      // Una pantalla recreada se ve nítida a cualquier tamaño: sirve la misma.
      return { id, title, caption, note, ratio: viewRatio(view), preview, full: preview };
    }
    return {
      id,
      title,
      caption,
      note,
      ratio: viewRatio(view),
      preview,
      full: (
        <ViewContent view={view} sizes="(min-width: 1200px) 1152px, 92vw" />
      ),
    };
  });
}

/** Una vista de la portada de un proyecto, lista para `ProjectCover`. */
export type CoverLayer = {
  id: string;
  title: string;
  /** Ancho entre alto. */
  ratio: number;
  /** Pantalla de teléfono: va encima de la esquina, no detrás. */
  tall: boolean;
  node: ReactNode;
};

export function coverLayers(
  project: Project,
  options: ViewOptions,
): CoverLayer[] {
  return getCoverViews(project).map((view, i) => {
    const ratio = viewRatio(view);
    return {
      id: view.id,
      title: view.title,
      ratio,
      tall: ratio < 1,
      // Solo la del frente se adelanta; las de atrás esperan su turno.
      node: (
        <ViewContent
          view={view}
          {...options}
          preload={i === 0 && options.preload}
        />
      ),
    };
  });
}
