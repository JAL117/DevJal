import { notFound } from "next/navigation";

/** Cualquier dirección que no existe muestra la página de error en su idioma. */
export default function UnknownPage() {
  notFound();
}
