import type { CSSProperties, ReactNode } from "react";
import {
  ArrowDown,
  BookOpen,
  Brain,
  Calendar,
  CalendarDays,
  CircleCheck,
  CircleHelp,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Eye,
  Filter,
  GraduationCap,
  Heart,
  History,
  House,
  IdCard,
  Info,
  ListChecks,
  Lock,
  LogOut,
  Mail,
  Percent,
  Plus,
  Save,
  Search,
  Settings,
  Shield,
  SquarePen,
  User,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Scaled, u } from "./scaled";

/*
 * App móvil de KairoLink (Flutter), recreada desde el código de `kairolink_app`:
 * login_screen, home_view, attendance_*_view, interventions_list_view,
 * report_intervention_view, profile_view y modern_nav_bar, en su tamaño base de
 * 390 × 844. Los nombres y porcentajes son inventados.
 */

// Primario que Material 3 genera con ColorScheme.fromSeed(0xFF1565C0).
const PRIMARY = "#405f90";
const primary = (alpha: number) => `rgb(64 95 144 / ${alpha})`;
const GREY = { 50: "#fafafa", 100: "#f5f5f5", 300: "#e0e0e0", 400: "#bdbdbd", 500: "#9e9e9e", 600: "#757575", 700: "#616161" };
const INK = "#2d3748";

const SCREEN_STYLE: CSSProperties = {
  borderRadius: u(40),
  border: `${u(8)} solid #14121f`,
  background: `linear-gradient(135deg, ${primary(0.1)}, ${primary(0.05)}, #fff), #e3f0ff`,
  fontFamily: 'Roboto, "Helvetica Neue", Arial, sans-serif',
  color: "#212121",
  boxSizing: "border-box",
};

export const PHONE_RATIO = 406 / 860;

function Phone({
  label,
  background,
  children,
}: {
  label: string;
  background?: string;
  children: ReactNode;
}) {
  return (
    <Scaled
      width={406}
      height={860}
      label={label}
      style={background ? { ...SCREEN_STYLE, background } : SCREEN_STYLE}
    >
      <div className="absolute inset-0 flex flex-col" style={{ paddingTop: u(47) }}>
        <div
          className="absolute inset-x-0 top-0 flex items-center justify-between px-7 text-sm font-semibold"
          style={{ height: u(47) }}
        >
          <span>9:41</span>
          <span
            className="rounded-sm"
            style={{ width: u(24), height: u(12), border: `${u(1.5)} solid #212121` }}
          />
        </div>
        {children}
      </div>
    </Scaled>
  );
}

const NAV: readonly { label: string; Icon: LucideIcon; gradient: string }[] = [
  { label: "Inicio", Icon: House, gradient: "#4caf50, #8bc34a" },
  { label: "Asistencias", Icon: ListChecks, gradient: "#2196f3, #03dac6" },
  { label: "Intervenciones", Icon: Brain, gradient: "#ff9800, #ffb74d" },
  { label: "Perfil", Icon: User, gradient: "#9c27b0, #e1bee7" },
];

function NavBar({ active }: { active: number }) {
  return (
    <div
      className="absolute inset-x-4 bottom-2 flex"
      style={{
        height: u(65),
        borderRadius: u(28),
        background: `linear-gradient(135deg, #fff, ${GREY[50]})`,
        border: `${u(1)} solid #eee`,
        boxShadow: `0 ${u(6)} ${u(16)} rgb(0 0 0 / 0.22)`,
      }}
    >
      {NAV.map(({ label, Icon, gradient }, i) => (
        <div
          key={label}
          className="mx-1 my-1.5 flex min-w-0 flex-1 flex-col items-center justify-center"
          style={{
            borderRadius: u(20),
            background: i === active ? `linear-gradient(135deg, ${gradient})` : undefined,
            color: i === active ? "#fff" : GREY[600],
          }}
        >
          <Icon style={{ width: u(20), height: u(20) }} />
          <span
            className="w-full truncate px-0.5 text-center"
            style={{ fontSize: u(11), fontWeight: i === active ? 700 : 500, letterSpacing: u(0.3) }}
          >
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}

function RoundIcon({ Icon }: { Icon: LucideIcon }) {
  return (
    <span
      className="mx-auto mt-6 grid shrink-0 place-items-center rounded-full text-white"
      style={{
        width: u(88),
        height: u(88),
        background: `linear-gradient(135deg, ${PRIMARY}, ${primary(0.8)})`,
        boxShadow: `0 ${u(6)} ${u(20)} ${primary(0.3)}`,
      }}
    >
      <Icon style={{ width: u(46), height: u(46) }} />
    </span>
  );
}

function Title({ children }: { children: ReactNode }) {
  return (
    <p
      className="text-center font-bold"
      style={{ color: PRIMARY, fontSize: u(26), letterSpacing: u(-0.5), lineHeight: 1.25 }}
    >
      {children}
    </p>
  );
}

function Pill({ size, children }: { size: number; children: ReactNode }) {
  return (
    <p
      className="mx-5 px-3 py-1 text-center font-semibold"
      style={{ color: PRIMARY, background: primary(0.1), borderRadius: u(14), fontSize: u(size) }}
    >
      {children}
    </p>
  );
}

const RISK = {
  "Muy Alto": { card: "#ffebee", ink: "#d32f2f", bar: "#ef5350, #d32f2f" },
  Alto: { card: "#fff3e0", ink: "#f57c00", bar: "#ffa726, #f57c00" },
  Medio: { card: "#fffde7", ink: "#ffa000", bar: "#ffca28, #ffa000" },
  Bajo: { card: "#e8f5e9", ink: "#388e3c", bar: "#66bb6a, #388e3c" },
} as const;

const AT_RISK: readonly {
  name: string;
  id: string;
  risk: keyof typeof RISK;
  percent: string;
}[] = [
  { name: "Carlos Mendez", id: "202401", risk: "Muy Alto", percent: "91.4%" },
  { name: "Ana García", id: "202404", risk: "Alto", percent: "78.2%" },
  { name: "Miguel Torres", id: "202403", risk: "Medio", percent: "54.6%" },
  { name: "Roberto Silva", id: "202405", risk: "Medio", percent: "47.9%" },
  { name: "Laura Jiménez", id: "202402", risk: "Bajo", percent: "12.3%" },
];

export function RiskPhone() {
  return (
    <Phone label="Pantalla de inicio de la app: lista de alumnos en riesgo, cada uno con su matrícula, carrera, nivel de riesgo y porcentaje.">
      <RoundIcon Icon={Users} />
      <div className="mt-5">
        <Title>Alumnos en Riesgo</Title>
      </div>
      <div className="mt-1.5">
        <Pill size={12}>Alumnos que requieren atención</Pill>
      </div>
      <div className="mx-5 mt-5 flex items-center gap-2.5">
        <div
          className="flex min-w-0 flex-1 items-center gap-3 px-3 text-base"
          style={{ height: u(54), borderRadius: u(12), background: GREY[100], color: "#49454f" }}
        >
          <Search className="shrink-0" style={{ width: u(22), height: u(22) }} />
          <span className="truncate">Buscar por nombre, matrícula o carrera...</span>
        </div>
        <div
          className="flex shrink-0 items-center gap-1.5 bg-white px-3 font-semibold"
          style={{
            height: u(44),
            borderRadius: u(12),
            border: `${u(1)} solid ${GREY[300]}`,
            color: PRIMARY,
            fontSize: u(13),
          }}
        >
          <Filter fill="currentColor" style={{ width: u(17), height: u(17) }} />
          Todos
          <ArrowDown style={{ width: u(13), height: u(13) }} />
        </div>
      </div>
      <div className="mt-4 space-y-3 px-4 py-3">
        {AT_RISK.map((student) => {
          const tone = RISK[student.risk];
          return (
            <div
              key={student.id}
              className="flex items-center gap-3 p-4"
              style={{
                background: tone.card,
                borderRadius: u(12),
                boxShadow: `0 ${u(2)} ${u(8)} rgb(0 0 0 / 0.05)`,
              }}
            >
              <span
                className="shrink-0"
                style={{
                  width: u(4),
                  height: u(40),
                  borderRadius: u(2),
                  background: `linear-gradient(${tone.bar})`,
                }}
              />
              <div className="min-w-0 leading-tight">
                <p className="truncate text-base font-bold" style={{ color: INK }}>
                  {student.name}
                </p>
                <p
                  className="mt-1 flex items-center gap-1 text-xs font-medium"
                  style={{ color: GREY[600] }}
                >
                  <IdCard style={{ width: u(14), height: u(14) }} />
                  {student.id} • Ing. en Software
                </p>
                <p className="mt-1 flex items-center gap-1 text-xs font-semibold">
                  <Shield
                    fill="currentColor"
                    style={{ width: u(14), height: u(14), color: tone.ink }}
                  />
                  <span style={{ color: tone.ink }}>{student.risk}</span>
                  <Percent
                    className="ml-1"
                    style={{ width: u(13), height: u(13), color: "#42a5f5" }}
                  />
                  <span style={{ color: "#42a5f5" }}>{student.percent}</span>
                </p>
              </div>
            </div>
          );
        })}
      </div>
      <NavBar active={0} />
    </Phone>
  );
}

const STATUS = [
  { code: "A", label: "Asistencias", color: "76 175 80" },
  { code: "R", label: "Retardos", color: "255 152 0" },
  { code: "P", label: "Permisos", color: "33 150 243" },
  { code: "F", label: "Faltas", color: "244 67 54" },
] as const;

const ATTENDANCE = [
  { name: "Carlos Mendez", id: "202401", status: "F" },
  { name: "Laura Jiménez", id: "202402", status: "A" },
  { name: "Miguel Torres", id: "202403", status: "R" },
  { name: "Ana García", id: "202404", status: "A" },
  { name: "Roberto Silva", id: "202405", status: "A" },
] as const;

const CLASS_INFO: readonly { Icon: LucideIcon; label: string; value: string }[] = [
  { Icon: Users, label: "Grupo", value: "A" },
  { Icon: BookOpen, label: "Materia", value: "Base de Datos" },
  { Icon: Calendar, label: "Fecha", value: "8/7/2025" },
];

export function AttendancePhone() {
  return (
    <Phone label="Pase de lista en la app: datos del grupo, resumen de asistencias, retardos, permisos y faltas, y la lista de alumnos con un botón para cada estado.">
      <div className="flex items-center justify-between px-5 py-3">
        <span
          className="grid place-items-center bg-white"
          style={{
            width: u(36),
            height: u(36),
            borderRadius: u(10),
            color: PRIMARY,
            boxShadow: `0 ${u(2)} ${u(6)} rgb(0 0 0 / 0.1)`,
          }}
        >
          <ChevronLeft style={{ width: u(20), height: u(20) }} />
        </span>
        <p className="text-lg font-bold" style={{ color: PRIMARY }}>
          Pase de Lista
        </p>
        <span style={{ width: u(36) }} />
      </div>
      <span
        className="mt-4 grid shrink-0 place-items-center text-white"
        style={{
          height: u(60),
          borderRadius: u(16),
          background: `linear-gradient(135deg, ${PRIMARY}, ${primary(0.8)})`,
          boxShadow: `0 ${u(6)} ${u(15)} ${primary(0.3)}`,
        }}
      >
        <ClipboardCheck style={{ width: u(30), height: u(30) }} />
      </span>
      <p
        className="mt-4 text-center text-2xl font-bold"
        style={{ color: PRIMARY, letterSpacing: u(-0.5) }}
      >
        Por Materia
      </p>
      <div
        className="mx-5 mt-3 space-y-1.5 bg-white p-3"
        style={{ borderRadius: u(10), boxShadow: `0 ${u(2)} ${u(8)} rgb(0 0 0 / 0.05)` }}
      >
        {CLASS_INFO.map(({ Icon, label, value }) => (
          <p key={label} className="flex items-center gap-2 text-sm">
            <span
              className="grid place-items-center"
              style={{
                width: u(24),
                height: u(24),
                borderRadius: u(6),
                color: PRIMARY,
                background: primary(0.1),
              }}
            >
              <Icon style={{ width: u(14), height: u(14) }} />
            </span>
            <span className="font-semibold" style={{ color: PRIMARY }}>
              {label}:
            </span>
            <span className="font-medium" style={{ color: GREY[700] }}>
              {value}
            </span>
          </p>
        ))}
      </div>
      <div className="mt-3.5">
        <Pill size={14}>Registra la asistencia de los alumnos</Pill>
      </div>
      <div
        className="mx-3 mt-8 mb-3 grid grid-cols-4 bg-white p-3 text-center"
        style={{ borderRadius: u(10), boxShadow: `0 ${u(2)} ${u(8)} rgb(0 0 0 / 0.05)` }}
      >
        {STATUS.map((status) => (
          <div key={status.code}>
            <p className="text-lg font-bold" style={{ color: `rgb(${status.color})` }}>
              {ATTENDANCE.filter((row) => row.status === status.code).length}
            </p>
            <p style={{ fontSize: u(11), color: GREY[600] }}>{status.label}</p>
          </div>
        ))}
      </div>
      <div className="space-y-1.5 px-3">
        {ATTENDANCE.map((row) => (
          <div
            key={row.id}
            className="flex items-center justify-between bg-white p-3"
            style={{ borderRadius: u(10), boxShadow: `0 ${u(1)} ${u(6)} rgb(0 0 0 / 0.04)` }}
          >
            <div className="leading-tight">
              <p className="text-sm font-semibold" style={{ color: INK }}>
                {row.name}
              </p>
              <p className="mt-1 text-xs" style={{ color: GREY[600] }}>
                {row.id}
              </p>
            </div>
            <div className="flex gap-1">
              {STATUS.map((status) => {
                const on = status.code === row.status;
                return (
                  <span
                    key={status.code}
                    className="grid place-items-center text-sm font-semibold"
                    style={{
                      width: u(36),
                      height: u(36),
                      borderRadius: u(8),
                      color: on ? "#fff" : `rgb(${status.color})`,
                      background: `rgb(${status.color} / ${on ? 1 : 0.1})`,
                      border: `${u(on ? 2 : 1)} solid rgb(${status.color} / ${on ? 1 : 0.3})`,
                    }}
                  >
                    {status.code}
                  </span>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <span
        className="absolute right-4 bottom-4 grid place-items-center text-white"
        style={{
          width: u(56),
          height: u(56),
          borderRadius: u(16),
          background: PRIMARY,
          boxShadow: `0 ${u(4)} ${u(10)} rgb(0 0 0 / 0.3)`,
        }}
      >
        <Save style={{ width: u(24), height: u(24) }} />
      </span>
    </Phone>
  );
}

const CASES = [
  {
    name: "Carlos Mendez",
    id: "202401",
    when: "Hoy",
    text: "Bajó su promedio y dejó de entregar tareas. Se acordó un plan de asesorías los martes.",
  },
  {
    name: "Roberto Silva",
    id: "202405",
    when: "Hace 3 días",
    text: "Reprobó la primera unidad. Va a repetir las prácticas con apoyo de su tutor.",
  },
] as const;

export function InterventionsPhone() {
  return (
    <Phone label="Casos de intervención en la app, separados en académico, personal y salud. Cada caso muestra al alumno, la descripción y quién es responsable.">
      <RoundIcon Icon={ClipboardCheck} />
      <div className="mt-5">
        <Title>Casos de Intervención</Title>
      </div>
      <div
        className="mx-6 mt-3.5 mb-2 grid grid-cols-3 bg-white text-center text-sm"
        style={{ borderRadius: u(16), boxShadow: `0 ${u(2)} ${u(8)} rgb(0 0 0 / 0.06)` }}
      >
        {["Académico", "Personal", "Salud"].map((tab, i) => (
          <span
            key={tab}
            className="grid place-items-center"
            style={{
              height: u(48),
              borderRadius: u(16),
              fontWeight: i === 0 ? 700 : 500,
              color: i === 0 ? PRIMARY : GREY[600],
              background: i === 0 ? primary(0.15) : undefined,
            }}
          >
            {tab}
          </span>
        ))}
      </div>
      <Pill size={14}>Gestiona intervenciones de alumnos</Pill>
      <div
        className="mx-4 mt-8 flex items-center gap-3 bg-white px-4 text-xs"
        style={{
          height: u(52),
          borderRadius: u(12),
          color: GREY[500],
          border: `${u(1)} solid #eee`,
          boxShadow: `0 ${u(3)} ${u(8)} rgb(0 0 0 / 0.06)`,
        }}
      >
        <Search style={{ width: u(20), height: u(20), color: PRIMARY }} />
        Buscar por nombre o matrícula...
      </div>
      <div className="space-y-3 px-4 pt-4">
        {CASES.map((item) => (
          <div
            key={item.id}
            className="bg-white p-4"
            style={{ borderRadius: u(12), boxShadow: `0 ${u(2)} ${u(8)} rgb(0 0 0 / 0.05)` }}
          >
            <div className="flex items-center gap-3">
              <span
                style={{ width: u(3), height: u(35), borderRadius: u(2), background: PRIMARY }}
              />
              <div className="flex-1 leading-tight">
                <p className="text-base font-bold" style={{ color: INK }}>
                  {item.name}
                </p>
                <p
                  className="mt-1 flex items-center gap-1 text-xs font-medium"
                  style={{ color: GREY[600] }}
                >
                  <IdCard style={{ width: u(14), height: u(14) }} />
                  {item.id}
                </p>
              </div>
              <span
                className="px-2.5 py-1 font-semibold"
                style={{
                  fontSize: u(10),
                  color: PRIMARY,
                  background: primary(0.1),
                  borderRadius: u(16),
                }}
              >
                {item.when}
              </span>
            </div>
            <p
              className="mt-3 p-2.5 text-xs"
              style={{
                background: GREY[50],
                color: GREY[700],
                borderRadius: u(10),
                lineHeight: 1.4,
              }}
            >
              {item.text}
            </p>
            <div className="mt-3 flex items-center gap-2.5 leading-tight">
              <span
                className="grid place-items-center p-1.5"
                style={{ borderRadius: u(6), color: PRIMARY, background: primary(0.1) }}
              >
                <User style={{ width: u(14), height: u(14) }} />
              </span>
              <div className="flex-1">
                <p style={{ fontSize: u(10), color: GREY[500] }}>Responsable</p>
                <p className="text-xs font-semibold" style={{ color: GREY[700] }}>
                  Tutor Académico
                </p>
              </div>
              <ChevronRight style={{ width: u(18), height: u(18), color: GREY[400] }} />
            </div>
          </div>
        ))}
      </div>
      <span
        className="absolute right-4 flex items-center gap-2 px-5 text-sm font-semibold text-white"
        style={{
          bottom: u(90),
          height: u(56),
          borderRadius: u(16),
          background: PRIMARY,
          boxShadow: `0 ${u(4)} ${u(12)} rgb(0 0 0 / 0.3)`,
        }}
      >
        <Plus style={{ width: u(22), height: u(22) }} />
        Nueva Intervención
      </span>
      <NavBar active={2} />
    </Phone>
  );
}

// La pantalla de inicio de sesión usa el azul del tema, no el primario generado.
const BRAND = "#1565c0";
const brand = (alpha: number) => `rgb(21 101 192 / ${alpha})`;

export function LoginPhone() {
  return (
    <Phone
      label="Inicio de sesión de la app KairoLink, sistema de alerta temprana, con correo y contraseña."
      background={`linear-gradient(135deg, ${brand(0.1)}, ${brand(0.05)}, #fff), #e3f0ff`}
    >
      <div className="flex flex-1 flex-col justify-center px-6 pb-8">
        <span
          className="mx-auto grid place-items-center rounded-full text-white"
          style={{
            width: u(108),
            height: u(108),
            background: `linear-gradient(135deg, ${BRAND}, ${brand(0.8)})`,
            boxShadow: `0 ${u(8)} ${u(25)} ${u(5)} ${brand(0.3)}`,
          }}
        >
          <GraduationCap style={{ width: u(60), height: u(60) }} />
        </span>
        <p
          className="mt-8 text-center text-2xl font-medium"
          style={{ color: GREY[600] }}
        >
          Bienvenido a
        </p>
        <p
          className="text-center font-bold"
          style={{ color: BRAND, fontSize: u(36), letterSpacing: u(-0.5), lineHeight: 1.25 }}
        >
          KairoLink
        </p>
        <p
          className="mt-2 px-4 py-2 text-center text-base font-semibold"
          style={{ color: BRAND, background: brand(0.1), borderRadius: u(20) }}
        >
          Sistema de Alerta Temprana
        </p>
        <div className="mt-12 space-y-5">
          {[
            { Icon: Mail, label: "Correo electrónico", end: null },
            { Icon: Lock, label: "Contraseña", end: Eye },
          ].map(({ Icon, label, end: End }) => (
            <div
              key={label}
              className="flex items-center gap-3 bg-white px-4 text-base"
              style={{
                height: u(64),
                borderRadius: u(16),
                border: `${u(1)} solid #eee`,
                boxShadow: `0 ${u(4)} ${u(10)} rgb(0 0 0 / 0.05)`,
                color: "#49454f",
              }}
            >
              <Icon style={{ width: u(22), height: u(22), color: BRAND }} />
              <span className="flex-1">{label}</span>
              {End ? (
                <End style={{ width: u(22), height: u(22), color: GREY[600] }} />
              ) : null}
            </div>
          ))}
        </div>
        <p
          className="mt-4 pr-3 text-right text-sm font-semibold"
          style={{ color: BRAND }}
        >
          ¿Olvidaste tu contraseña?
        </p>
        <span
          className="mt-10 grid place-items-center text-base font-semibold text-white"
          style={{
            height: u(56),
            borderRadius: u(16),
            background: `linear-gradient(90deg, ${BRAND}, ${brand(0.8)})`,
            boxShadow: `0 ${u(4)} ${u(10)} ${brand(0.3)}`,
          }}
        >
          Iniciar Sesión
        </span>
      </div>
    </Phone>
  );
}

const LIST_TYPES: readonly {
  Icon: LucideIcon;
  title: string;
  subtitle: string;
  color: string;
}[] = [
  {
    Icon: History,
    title: "Historial de Asistencias",
    subtitle: "Consulta el registro histórico de asistencias",
    color: "64 95 144",
  },
  {
    Icon: Users,
    title: "Por Grupo",
    subtitle: "Gestiona la asistencia de un grupo completo",
    color: "33 150 243",
  },
  {
    Icon: BookOpen,
    title: "Por Materia",
    subtitle: "Registra asistencia para una materia específica",
    color: "156 39 176",
  },
  {
    Icon: Heart,
    title: "Tutorados",
    subtitle: "Revisa la asistencia de tus alumnos tutorados",
    color: "76 175 80",
  },
];

export function ListTypePhone() {
  return (
    <Phone
      label="Elección del tipo de pase de lista en la app: historial, por grupo, por materia o tutorados."
      background="#e3f0ff"
    >
      <RoundIcon Icon={ClipboardCheck} />
      <div className="mt-5">
        <Title>Pase de Lista</Title>
      </div>
      <p
        className="mt-1.5 px-3 py-1 text-center text-xs font-semibold"
        style={{ color: PRIMARY, background: primary(0.1), borderRadius: u(16) }}
      >
        Selecciona el tipo de lista que deseas gestionar
      </p>
      <div className="mt-5.5 space-y-4 px-6">
        {LIST_TYPES.map(({ Icon, title, subtitle, color }) => (
          <div
            key={title}
            className="flex items-center gap-3 bg-white p-4"
            style={{ borderRadius: u(16), boxShadow: `0 ${u(2)} ${u(10)} rgb(0 0 0 / 0.05)` }}
          >
            <span
              className="grid shrink-0 place-items-center"
              style={{
                width: u(48),
                height: u(48),
                borderRadius: u(10),
                color: `rgb(${color})`,
                background: `rgb(${color} / 0.1)`,
              }}
            >
              <Icon style={{ width: u(24), height: u(24) }} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-base leading-tight font-semibold" style={{ color: INK }}>
                {title}
              </p>
              <p className="mt-0.5 text-xs" style={{ color: GREY[600], lineHeight: 1.3 }}>
                {subtitle}
              </p>
            </div>
            <ChevronRight
              className="shrink-0"
              style={{ width: u(20), height: u(20), color: GREY[400] }}
            />
          </div>
        ))}
      </div>
      <NavBar active={1} />
    </Phone>
  );
}

const FORM: readonly { label: string; Icon: LucideIcon; value: string }[] = [
  { label: "Materia *", Icon: BookOpen, value: "Base de Datos (5)" },
  { label: "Categoría *", Icon: ListChecks, value: "Académico" },
  { label: "Fecha del Incidente *", Icon: CalendarDays, value: "8/7/2025" },
  { label: "Nombre del Responsable *", Icon: User, value: "Patricia Luna" },
];

function FieldLabel({ children }: { children: ReactNode }) {
  return (
    <p
      className="flex items-center gap-1.5 text-base font-semibold"
      style={{ color: INK, lineHeight: 1.25 }}
    >
      {children}
      <Info style={{ width: u(16), height: u(16), color: GREY[400] }} />
    </p>
  );
}

function Field({ Icon, value }: { Icon: LucideIcon; value: string }) {
  return (
    <div
      className="mt-2 flex items-center gap-3 bg-white px-3.5 text-base"
      style={{ height: u(52), borderRadius: u(12), border: `${u(1)} solid #79747e` }}
    >
      <Icon style={{ width: u(21), height: u(21), color: "#49454f" }} />
      {value}
    </div>
  );
}

export function NewCasePhone() {
  return (
    <Phone
      label="Formulario de nueva intervención en la app: estudiante, materia, categoría, fecha y responsable."
      background="#e3f0ff"
    >
      <div
        className="absolute inset-x-0 top-0 flex items-end justify-between bg-white px-4 pb-4"
        style={{ height: u(103) }}
      >
        <ChevronLeft style={{ width: u(24), height: u(24), color: PRIMARY }} />
        <p className="font-bold" style={{ color: PRIMARY, fontSize: u(20), lineHeight: 1.2 }}>
          Nueva Intervención
        </p>
        <CircleCheck
          fill={PRIMARY}
          color="#fff"
          style={{ width: u(28), height: u(28) }}
        />
      </div>
      <div
        className="mx-4 bg-white px-5 pt-6"
        style={{
          marginTop: u(76),
          height: u(760),
          borderRadius: u(24),
          boxShadow: `0 ${u(4)} ${u(14)} rgb(0 0 0 / 0.16)`,
        }}
      >
        <span
          className="mx-auto grid place-items-center rounded-full"
          style={{ width: u(64), height: u(64), color: PRIMARY, background: primary(0.1) }}
        >
          <SquarePen style={{ width: u(32), height: u(32) }} />
        </span>
        <div className="mt-4">
          <FieldLabel>Estudiante *</FieldLabel>
          <Field Icon={Search} value="Carlos Mendez - 202401" />
          <div
            className="mt-2 flex items-center gap-3 p-3"
            style={{
              borderRadius: u(12),
              background: "rgb(76 175 80 / 0.1)",
              border: `${u(1)} solid rgb(76 175 80 / 0.3)`,
            }}
          >
            <CircleCheck
              fill="#43a047"
              color="#fff"
              style={{ width: u(26), height: u(26) }}
            />
            <div className="text-sm leading-snug">
              <p className="font-semibold">Carlos Mendez</p>
              <p style={{ color: GREY[600] }}>202401</p>
            </div>
          </div>
        </div>
        {FORM.map((field) => (
          <div key={field.label} className="mt-4">
            <FieldLabel>{field.label}</FieldLabel>
            <Field Icon={field.Icon} value={field.value} />
          </div>
        ))}
      </div>
    </Phone>
  );
}

const OPTIONS: readonly { Icon: LucideIcon; title: string; subtitle: string }[] = [
  { Icon: Settings, title: "Configuración", subtitle: "Ajustes de la aplicación" },
  {
    Icon: CircleHelp,
    title: "Ayuda y Soporte",
    subtitle: "Preguntas frecuentes y contacto",
  },
  {
    Icon: Info,
    title: "Acerca de la aplicación",
    subtitle: "Información y versión",
  },
];

export function ProfilePhone() {
  return (
    <Phone label="Perfil en la app, con el nombre y correo del tutor, las opciones de configuración, ayuda y acerca de, y el botón para cerrar sesión.">
      <div className="px-5 pt-8">
        <span
          className="mx-auto grid place-items-center rounded-full font-bold text-white"
          style={{
            width: u(64),
            height: u(64),
            fontSize: u(29),
            background: `linear-gradient(135deg, ${PRIMARY}, ${primary(0.8)})`,
            boxShadow: `0 ${u(8)} ${u(25)} ${u(5)} ${primary(0.3)}`,
          }}
        >
          PL
        </span>
        <div
          className="mt-8 bg-white px-5 py-6 text-center"
          style={{ borderRadius: u(20), boxShadow: `0 ${u(4)} ${u(14)} rgb(0 0 0 / 0.05)` }}
        >
          <p className="font-bold" style={{ color: INK, fontSize: u(22), lineHeight: 1.2 }}>
            Patricia Luna
          </p>
          <span
            className="mt-2 inline-block px-3 py-1.5 font-semibold"
            style={{
              color: PRIMARY,
              background: primary(0.1),
              borderRadius: u(20),
              fontSize: u(15),
            }}
          >
            patricia.luna@ejemplo.edu.mx
          </span>
        </div>
        <p className="mt-8 text-lg font-semibold" style={{ color: GREY[700] }}>
          Configuración
        </p>
        <div className="mt-4 space-y-3">
          {OPTIONS.map(({ Icon, title, subtitle }) => (
            <div
              key={title}
              className="flex items-center gap-4 bg-white p-4"
              style={{ borderRadius: u(16), boxShadow: `0 ${u(2)} ${u(12)} rgb(0 0 0 / 0.05)` }}
            >
              <span
                className="grid shrink-0 place-items-center"
                style={{
                  width: u(48),
                  height: u(48),
                  borderRadius: u(12),
                  color: PRIMARY,
                  background: primary(0.13),
                }}
              >
                <Icon style={{ width: u(24), height: u(24) }} />
              </span>
              <div className="min-w-0 flex-1 leading-tight">
                <p className="text-base font-bold" style={{ color: INK }}>
                  {title}
                </p>
                <p className="mt-1 text-sm" style={{ color: GREY[600] }}>
                  {subtitle}
                </p>
              </div>
              <span
                className="grid shrink-0 place-items-center p-2"
                style={{ borderRadius: u(8), color: PRIMARY, background: primary(0.1) }}
              >
                <ChevronRight style={{ width: u(18), height: u(18) }} />
              </span>
            </div>
          ))}
        </div>
        <span
          className="mt-8 flex items-center justify-center gap-2 text-base font-semibold text-white"
          style={{
            height: u(58),
            borderRadius: u(16),
            background: "linear-gradient(90deg, #e53935, #d32f2f)",
            boxShadow: `0 ${u(4)} ${u(10)} rgb(229 57 53 / 0.3)`,
          }}
        >
          <LogOut style={{ width: u(20), height: u(20) }} />
          Cerrar Sesión
        </span>
      </div>
      <NavBar active={3} />
    </Phone>
  );
}
