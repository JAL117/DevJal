import type { ComponentType } from "react";
import type { ScreenId } from "@/data/projects";
import {
  AttendancePhone,
  InterventionsPhone,
  ListTypePhone,
  LoginPhone,
  NewCasePhone,
  PHONE_RATIO,
  ProfilePhone,
  RiskPhone,
} from "./kairolink-app";
import {
  MAIN_RATIO,
  PharmaoptigenMain,
  PharmaoptigenResults,
  PharmaoptigenResultsEnd,
  PharmaoptigenRunning,
  RESULTS_RATIO,
} from "./pharmaoptigen-app";

export const SCREENS: Record<ScreenId, ComponentType> = {
  "kairolink-login": LoginPhone,
  "kairolink-riesgo": RiskPhone,
  "kairolink-tipo": ListTypePhone,
  "kairolink-lista": AttendancePhone,
  "kairolink-casos": InterventionsPhone,
  "kairolink-nuevo": NewCasePhone,
  "kairolink-perfil": ProfilePhone,
  "pharmaoptigen-main": PharmaoptigenMain,
  "pharmaoptigen-running": PharmaoptigenRunning,
  "pharmaoptigen-results": PharmaoptigenResults,
  "pharmaoptigen-results-end": PharmaoptigenResultsEnd,
};

/** Ancho entre alto de las pantallas que van en una galería. */
export function screenRatio(id: ScreenId) {
  if (id.startsWith("kairolink")) return PHONE_RATIO;
  return id.startsWith("pharmaoptigen-results") ? RESULTS_RATIO : MAIN_RATIO;
}
