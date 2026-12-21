import type { ReactNode } from "react";

/** Se vuelve a montar en cada navegación: la página nueva entra con un fundido. */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="entrada-pagina">{children}</div>;
}
