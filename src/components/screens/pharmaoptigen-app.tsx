import type { CSSProperties, ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import {
  EXPIRY_END,
  EXPIRY_START,
  PLAN_END,
  PLAN_ROWS,
  PLAN_START,
} from "@/data/pharmaoptigen-output";
import { cn } from "@/lib/utils";
import { Scaled, u } from "./scaled";

/*
 * Ventanas de escritorio de PharmaOptiGen (tkinter, tema «clam»), recreadas desde
 * `main.py`. El plan y las caducidades vienen de `data/pharmaoptigen-output`.
 */

const FACE = "#dcdad5";
const LINE = "#9e9a91";
const FONT: CSSProperties = {
  fontFamily: '"Segoe UI", Tahoma, "Helvetica Neue", Arial, sans-serif',
  color: "#000",
  background: FACE,
};

function Window({
  title,
  width,
  height,
  label,
  children,
}: {
  title: string;
  width: number;
  height: number;
  label: string;
  children: ReactNode;
}) {
  return (
    <Scaled
      width={width}
      height={height}
      label={label}
      className="flex flex-col"
      style={{ ...FONT, borderRadius: u(8), border: `${u(1)} solid #8d8a83`, fontSize: u(12) }}
    >
      <div
        className="flex shrink-0 items-center justify-between bg-white pl-3"
        style={{ height: u(32) }}
      >
        <span>{title}</span>
        <span className="flex h-full items-center" style={{ color: "#333", fontSize: u(13) }}>
          {["–", "□", "×"].map((mark) => (
            <span key={mark} className="grid h-full place-items-center" style={{ width: u(44) }}>
              {mark}
            </span>
          ))}
        </span>
      </div>
      {children}
    </Scaled>
  );
}

function LabelFrame({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("relative pt-2", className)}>
      <div
        className="flex h-full flex-col p-2.5 pt-3"
        style={{ border: `${u(1)} solid ${LINE}` }}
      >
        {children}
      </div>
      <span className="absolute left-2 px-1" style={{ top: 0, background: FACE }}>
        {title}
      </span>
    </div>
  );
}

function Entry({ value, className }: { value: string; className?: string }) {
  return (
    <span
      className={cn("flex items-center truncate bg-white px-1.5", className)}
      style={{ height: u(24), border: `${u(1)} solid ${LINE}` }}
    >
      {value}
    </span>
  );
}

function TkButton({
  disabled = false,
  children,
}: {
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <span
      className="inline-flex items-center justify-center px-3 whitespace-nowrap"
      style={{
        height: u(27),
        color: disabled ? "#999" : undefined,
        background: FACE,
        border: `${u(1)} solid ${LINE}`,
        boxShadow: `inset ${u(1)} ${u(1)} 0 #fff, inset ${u(-1)} ${u(-1)} 0 #bdb9b0`,
      }}
    >
      {children}
    </span>
  );
}

const FILES = [
  { label: "Inventario (.csv):", value: "inventario.csv" },
  { label: "Ventas (.csv):", value: "ventas.csv" },
] as const;

const PARAMS = [
  ["Presupuesto Mensual:", "20000", "Capacidad Almacén (unid.):", "10000"],
  ["Tamaño Población (AG):", "100", "Generaciones (AG):", "100"],
  ["Tasa Mutación (0-1):", "0.05", "Nivel Servicio (0-1):", "0.95"],
  ["Semanas Simulación:", "8", "Máx Offset Pedido (sem.):", "4"],
] as const;

export const MAIN_RATIO = 640 / 436;
export const RESULTS_RATIO = 1190 / 730;

function MainWindow({ running }: { running: boolean }) {
  return (
    <Window
      title="PharmaOptiGen - Optimización de Inventario v2.1"
      width={640}
      height={436}
      label={
        running
          ? "PharmaOptiGen mientras corre el algoritmo genético: los botones están desactivados y una barra muestra el avance."
          : "Ventana principal de PharmaOptiGen: selección de los archivos de inventario y ventas, los parámetros del algoritmo genético y el botón para ejecutar la optimización."
      }
    >
      <div className="flex flex-1 flex-col p-4">
        <LabelFrame title="Archivos de Datos">
          <div className="space-y-2.5">
            {FILES.map((file) => (
              <div key={file.label} className="flex items-center gap-2.5">
                <span style={{ width: u(100) }}>{file.label}</span>
                <Entry value={file.value} className="flex-1" />
                <TkButton>Seleccionar</TkButton>
              </div>
            ))}
          </div>
        </LabelFrame>
        <LabelFrame title="Parámetros" className="mt-4">
          <div className="space-y-1.5">
            {PARAMS.map(([a, av, b, bv]) => (
              <div key={a} className="flex items-center">
                <span style={{ width: u(150) }}>{a}</span>
                <span style={{ width: u(116) }}>
                  <Entry value={av} />
                </span>
                <span className="ml-7" style={{ width: u(164) }}>
                  {b}
                </span>
                <span style={{ width: u(116) }}>
                  <Entry value={bv} />
                </span>
              </div>
            ))}
          </div>
        </LabelFrame>
        <div className="mt-5 flex justify-center gap-2.5">
          <TkButton disabled={running}>Ejecutar Optimización</TkButton>
          <TkButton disabled>Mostrar Evolución Fitness</TkButton>
        </div>
        <p
          className="mt-auto px-1.5 py-0.5"
          style={{
            border: `${u(1)} solid`,
            borderColor: `${LINE} #fff #fff ${LINE}`,
          }}
        >
          {running
            ? "Ejecutando Algoritmo Genético... (puede tardar)"
            : "Archivo seleccionado: ventas.csv"}
        </p>
        {running ? (
          <span
            className="mt-1 block overflow-hidden"
            style={{ height: u(14), background: "#bab5ab", border: `${u(1)} solid ${LINE}` }}
          >
            <span
              className="barra-progreso block h-full"
              style={{ width: "22%", background: FACE, border: `${u(1)} solid ${LINE}` }}
            />
          </span>
        ) : null}
      </div>
    </Window>
  );
}

const PLAN_COLUMNS: readonly { label: string; width: number; numeric?: boolean }[] = [
  { label: "Medicamento", width: 118 },
  { label: "Código", width: 72 },
  { label: "Stock Actual", width: 88, numeric: true },
  { label: "Prom. Venta Sem.", width: 116, numeric: true },
  { label: "Cant. Sug. Pedir", width: 110, numeric: true },
  { label: "Semana Pedido (Offset)", width: 150, numeric: true },
  { label: "Fecha Pedido Sug.", width: 118 },
  { label: "T. Entrega (sem)", width: 110, numeric: true },
  { label: "Fecha Llegada Est.", width: 122 },
  { label: "Costo Estimado Item", width: 128, numeric: true },
];

const EXPIRY_COLUMNS = [
  { label: "Nombre", width: 128 },
  { label: "Codigo", width: 82 },
  { label: "Cantidad", width: 78 },
  { label: "Fecha Caducidad", width: 122 },
  { label: "Estado", width: 88 },
] as const;

export function PharmaoptigenMain() {
  return <MainWindow running={false} />;
}

export function PharmaoptigenRunning() {
  return <MainWindow running />;
}

function ResultsWindow({ end }: { end: boolean }) {
  const plan = end ? PLAN_END : PLAN_START;
  const firstRow = end ? PLAN_ROWS - PLAN_END.length : 0;
  const expiry = end ? EXPIRY_END : EXPIRY_START;

  return (
    <Window
      title="Resultados de la Optimización"
      width={1190}
      height={730}
      label={
        end
          ? "Final de los resultados de PharmaOptiGen: los últimos pedidos del plan, su costo total de 18,203.90 y los medicamentos próximos a caducar."
          : "Ventana de resultados de PharmaOptiGen: el plan de reposición sugerido por el algoritmo, ordenado por urgencia, y el estado de caducidad del inventario."
      }
    >
      <div className="flex flex-1 flex-col p-2.5">
        <LabelFrame title="Plan de Reposición Sugerido (Ordenado por Urgencia)">
          <div style={{ border: `${u(1)} solid ${LINE}` }}>
            <div className="flex text-white" style={{ background: "#404040", height: u(22) }}>
              <span style={{ width: u(32), background: "#404040" }} />
              {PLAN_COLUMNS.map((column) => (
                <span
                  key={column.label}
                  className="grid place-items-center truncate font-semibold"
                  style={{
                    width: u(column.width),
                    borderLeft: `${u(1)} solid #abb1ad`,
                    fontSize: u(11.5),
                  }}
                >
                  {column.label}
                </span>
              ))}
            </div>
            {plan.map((row, i) => (
              <div
                key={row[0]}
                className="flex"
                style={{
                  height: u(21),
                  background: i === 0 ? "#e4ded4" : "#f4f4f3",
                  borderTop: `${u(1)} solid #abb1ad`,
                }}
              >
                <span
                  className="grid place-items-center"
                  style={{ width: u(32), background: "#bfbfbf" }}
                >
                  {firstRow + i + 1}
                </span>
                {row.map((cell, j) => (
                  <span
                    key={PLAN_COLUMNS[j].label}
                    className={cn(
                      "flex items-center overflow-hidden px-1.5 whitespace-nowrap",
                      PLAN_COLUMNS[j].numeric && "justify-end",
                    )}
                    style={{
                      width: u(PLAN_COLUMNS[j].width),
                      borderLeft: `${u(1)} solid #abb1ad`,
                    }}
                  >
                    {cell}
                  </span>
                ))}
              </div>
            ))}
            <p
              className="px-2 py-0.5"
              style={{ borderTop: `${u(1)} solid ${LINE}`, background: FACE }}
            >
              {PLAN_ROWS} rows x 10 columns
            </p>
          </div>
        </LabelFrame>

        <div className="mt-3 flex gap-2.5">
          <LabelFrame title="Gráfico Demanda vs Inventario" className="flex-1">
            <div className="flex items-center gap-2.5">
              Medicamento:
              <span
                className="flex flex-1 items-center justify-between bg-white pl-1.5"
                style={{ height: u(25), border: `${u(1)} solid ${LINE}` }}
              >
                Paracetamol (MED002)
                <span
                  className="grid h-full place-items-center"
                  style={{ width: u(20), background: FACE }}
                >
                  <ChevronDown style={{ width: u(13), height: u(13) }} />
                </span>
              </span>
              <TkButton>Mostrar Gráfico</TkButton>
            </div>
          </LabelFrame>
          <LabelFrame title="Estado de Caducidad (Inventario Inicial)" className="flex-1">
            <div className="flex">
              <div className="flex-1" style={{ border: `${u(1)} solid ${LINE}` }}>
                <div className="flex" style={{ height: u(22) }}>
                  {EXPIRY_COLUMNS.map((column) => (
                    <span
                      key={column.label}
                      className="grid flex-auto place-items-center"
                      style={{
                        width: u(column.width),
                        border: `${u(1)} solid`,
                        borderColor: `#fff ${LINE} ${LINE} #fff`,
                      }}
                    >
                      {column.label}
                    </span>
                  ))}
                </div>
                {expiry.map((row) => (
                  <div
                    key={row[1]}
                    className="flex items-center"
                    style={{
                      height: u(20),
                      background: row[4] === "CADUCADO" ? "#ffdddd" : "#ffffcc",
                    }}
                  >
                    {row.map((cell, j) => (
                      <span
                        key={EXPIRY_COLUMNS[j].label}
                        className={cn("flex-auto px-1", j === 4 && "text-center")}
                        style={{ width: u(EXPIRY_COLUMNS[j].width) }}
                      >
                        {cell}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
              <span
                className={cn("flex flex-col", end && "justify-end")}
                style={{ width: u(14), background: "#bab5ab", border: `${u(1)} solid ${LINE}` }}
              >
                <span
                  className="block"
                  style={{ height: "28%", background: FACE, borderBottom: `${u(1)} solid ${LINE}` }}
                />
              </span>
            </div>
          </LabelFrame>
        </div>
        <div className="mt-auto flex justify-center">
          <TkButton>Cerrar</TkButton>
        </div>
      </div>
    </Window>
  );
}

export function PharmaoptigenResults() {
  return <ResultsWindow end={false} />;
}

export function PharmaoptigenResultsEnd() {
  return <ResultsWindow end />;
}
