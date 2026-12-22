"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentType,
  type KeyboardEvent,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import {
  BriefcaseBusiness,
  Check,
  Code,
  Copy,
  FolderOpen,
  House,
  Languages,
  Moon,
  Search,
  Sun,
  UserRound,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/brand";
import {
  OTHER_LANGUAGE,
  rememberLocale,
} from "@/components/i18n/language-link";
import { useLocale } from "@/components/i18n/locale-provider";
import { localeHref, stripLocale } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { Kbd } from "./kbd";

/** El botón del menú abre la paleta con este evento. */
const OPEN_EVENT = "abrir-paleta";

const TEXT = {
  es: {
    title: "Paleta de comandos",
    open: "Abrir la paleta de comandos",
    placeholder: "Busca una página o una acción…",
    empty: "No encontré nada con eso.",
    groups: {
      pages: "Páginas",
      projects: "Proyectos",
      actions: "Acciones",
      links: "Enlaces",
    },
    home: "Inicio",
    about: "Sobre mí",
    experience: "Experiencia",
    allProjects: "Todos los proyectos",
    light: "Cambiar a tema claro",
    dark: "Cambiar a tema oscuro",
    copyEmail: "Copiar mi correo",
    copied: "Correo copiado",
    code: "Ver el código de este sitio",
    move: "moverte",
    select: "abrir",
    close: "cerrar",
  },
  en: {
    title: "Command palette",
    open: "Open the command palette",
    placeholder: "Search for a page or an action…",
    empty: "Nothing matches that.",
    groups: {
      pages: "Pages",
      projects: "Projects",
      actions: "Actions",
      links: "Links",
    },
    home: "Home",
    about: "About me",
    experience: "Experience",
    allProjects: "All projects",
    light: "Switch to light mode",
    dark: "Switch to dark mode",
    copyEmail: "Copy my email",
    copied: "Email copied",
    code: "See this site's code",
    move: "move",
    select: "open",
    close: "close",
  },
};

type Group = keyof (typeof TEXT)["es"]["groups"];

type Command = {
  id: string;
  group: Group;
  label: string;
  /** Otras palabras con las que se encuentra, en los dos idiomas. */
  keywords?: string;
  Icon: ComponentType<{ className?: string }>;
  run: () => void;
};

export type PaletteProject = { slug: string; title: string };

const noSubscription = () => () => {};

/** En Mac el atajo es ⌘K; en lo demás, Ctrl K. */
function useIsMac() {
  return useSyncExternalStore(
    noSubscription,
    () => /Mac|iPhone|iPad/.test(navigator.platform),
    () => true,
  );
}

/** Sin acentos ni mayúsculas, para buscar «proyecto» o «proyécto» igual. */
const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

/** El botón que la abre, en el menú de computadora. */
export function PaletteTrigger({ className }: { className?: string }) {
  const t = TEXT[useLocale()];
  const isMac = useIsMac();

  return (
    <button
      type="button"
      aria-label={t.open}
      aria-keyshortcuts="Meta+K Control+K"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      className={cn(
        "group h-10 cursor-pointer items-center gap-2 rounded-full border border-border bg-background/60 pr-1.5 pl-3 text-muted-foreground transition-colors hover:border-foreground/20 hover:bg-accent hover:text-foreground",
        className,
      )}
    >
      <Search
        aria-hidden
        className="size-4 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-12"
      />
      <Kbd>{isMac ? "⌘K" : "Ctrl K"}</Kbd>
    </button>
  );
}

/** Una búsqueda para ir a cualquier página o hacer algo sin usar el mouse. */
export function CommandPalette({
  projects,
}: {
  projects: readonly PaletteProject[];
}) {
  const lang = useLocale();
  const t = TEXT[lang];
  const router = useRouter();
  const path = stripLocale(usePathname());
  const { resolvedTheme, setTheme } = useTheme();
  const isMac = useIsMac();
  const listId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [notice, setNotice] = useState("");

  /** Al cerrarse queda limpia, así la próxima vez abre sin búsqueda vieja. */
  function close() {
    setOpen(false);
    setQuery("");
    setActive(0);
    setNotice("");
  }

  // ⌘K o Ctrl K la abren y la cierran desde cualquier página. Manda el estado de React.
  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "k")
        return;
      event.preventDefault();
      setOpen((isOpen) => !isOpen);
    };
    const show = () => setOpen(true);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(OPEN_EVENT, show);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(OPEN_EVENT, show);
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      inputRef.current?.focus();
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const go = (href: string) => () => {
    close();
    router.push(localeHref(href, lang));
  };
  const visit = (href: string) => () => {
    close();
    window.open(href, "_blank", "noopener,noreferrer");
  };
  const other = OTHER_LANGUAGE[lang];
  const isDark = resolvedTheme === "dark";

  const commands: Command[] = [
    { id: "home", group: "pages", label: t.home, keywords: "inicio home", Icon: House, run: go("/") },
    { id: "about", group: "pages", label: t.about, keywords: "sobre mi about me formacion education certificaciones", Icon: UserRound, run: go("/about") },
    { id: "experience", group: "pages", label: t.experience, keywords: "experiencia experience trabajo work", Icon: BriefcaseBusiness, run: go("/#experiencia") },
    { id: "projects", group: "pages", label: t.allProjects, keywords: "proyectos projects", Icon: FolderOpen, run: go("/projects") },
    ...projects.map(({ slug, title }) => ({
      id: `project-${slug}`,
      group: "projects" as const,
      label: title,
      keywords: "proyecto project",
      Icon: FolderOpen,
      run: go(`/projects/${slug}`),
    })),
    {
      id: "language",
      group: "actions",
      label: other.label,
      keywords: "idioma language english espanol ingles spanish",
      Icon: Languages,
      run: () => {
        rememberLocale(other.locale);
        window.location.assign(localeHref(path, other.locale));
      },
    },
    {
      id: "theme",
      group: "actions",
      label: isDark ? t.light : t.dark,
      keywords: "tema theme claro oscuro light dark",
      Icon: isDark ? Sun : Moon,
      run: () => {
        setTheme(isDark ? "light" : "dark");
        close();
      },
    },
    {
      id: "email",
      group: "actions",
      label: t.copyEmail,
      keywords: "correo email mail contacto contact",
      Icon: Copy,
      run: () => {
        void navigator.clipboard.writeText(siteConfig.email).then(() => {
          setNotice(t.copied);
          setTimeout(close, 900);
        });
      },
    },
    { id: "linkedin", group: "links", label: "LinkedIn", Icon: LinkedinIcon, run: visit(siteConfig.socials.linkedin) },
    { id: "github", group: "links", label: "GitHub", Icon: GithubIcon, run: visit(siteConfig.socials.github) },
    { id: "code", group: "links", label: t.code, keywords: "codigo code repo", Icon: Code, run: visit(siteConfig.repo) },
  ];

  const words = normalize(query).split(/\s+/).filter(Boolean);
  const results = commands.filter((command) => {
    // Por inicio de palabra: «tema» no debe encontrar «Sistema».
    const terms = normalize(
      `${command.label} ${command.keywords ?? ""} ${t.groups[command.group]}`,
    ).split(/\s+/);
    return words.every((word) => terms.some((term) => term.startsWith(word)));
  });
  const current = Math.min(active, Math.max(results.length - 1, 0));
  const optionId = (index: number) => `${listId}-${index}`;

  // La opción elegida con las flechas siempre queda a la vista.
  useEffect(() => {
    if (!open) return;
    document
      .getElementById(`${listId}-${current}`)
      ?.scrollIntoView({ block: "nearest" });
  }, [open, current, listId]);

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActive((current + step + results.length) % Math.max(results.length, 1));
    }
    if (event.key === "Enter") {
      event.preventDefault();
      results[current]?.run();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label={t.title}
      // Esc también pasa por el estado; así un ⌘K inmediato no choca con el cierre.
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      // El aviso de cierre llega un instante después: si ya se volvió a abrir, se ignora.
      onClose={() => {
        if (!dialogRef.current?.open) close();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
      className="paleta mx-auto mt-[12vh] mb-auto w-[min(36rem,calc(100vw-2rem))] max-w-none overflow-visible bg-transparent p-0 text-foreground"
    >
      {open ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: -8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-black/40"
        >
          <div className="flex items-center gap-3 border-b border-border px-4">
            <Search className="size-5 shrink-0 text-muted-foreground" aria-hidden />
            <input
              ref={inputRef}
              role="combobox"
              aria-expanded
              aria-controls={listId}
              aria-activedescendant={
                results.length > 0 ? optionId(current) : undefined
              }
              aria-autocomplete="list"
              value={query}
              placeholder={t.placeholder}
              onChange={(event) => {
                setQuery(event.target.value);
                setActive(0);
              }}
              onKeyDown={onKeyDown}
              className="h-14 flex-1 bg-transparent text-[17px] outline-none placeholder:text-muted-foreground focus-visible:ring-0 focus-visible:ring-offset-0"
            />
            <Kbd>esc</Kbd>
          </div>

          <ul
            id={listId}
            role="listbox"
            aria-label={t.title}
            className="max-h-[min(24rem,55vh)] overflow-y-auto overscroll-contain p-2"
          >
            {results.length === 0 ? (
              <li role="presentation" className="px-3 py-8 text-center text-muted-foreground">
                {t.empty}
              </li>
            ) : null}
            {results.map((command, index) => {
              const selected = index === current;
              const showGroup =
                index === 0 || results[index - 1].group !== command.group;
              return (
                <li key={command.id} role="presentation">
                  {showGroup ? (
                    <p
                      aria-hidden
                      className="px-3 pt-3 pb-1.5 text-[13px] text-muted-foreground"
                    >
                      {t.groups[command.group]}
                    </p>
                  ) : null}
                  <div
                    id={optionId(index)}
                    role="option"
                    aria-selected={selected}
                    onMouseMove={() => setActive(index)}
                    onClick={command.run}
                    className={cn(
                      "flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 transition-colors",
                      selected && "bg-brand-muted text-foreground",
                    )}
                  >
                    <command.Icon
                      className={cn(
                        "size-[18px] shrink-0 transition-[color,transform] duration-200",
                        selected
                          ? "scale-110 text-brand"
                          : "text-muted-foreground",
                      )}
                    />
                    <span className="flex-1 truncate">{command.label}</span>
                    {selected ? <Kbd>↵</Kbd> : null}
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-4 border-t border-border px-4 py-2.5 text-[13px] text-muted-foreground">
            {notice ? (
              <p role="status" className="flex items-center gap-1.5 text-foreground">
                <Check className="size-4 text-brand" aria-hidden />
                {notice}
              </p>
            ) : (
              <>
                <span className="flex items-center gap-1.5">
                  <Kbd>↑</Kbd>
                  <Kbd>↓</Kbd>
                  {t.move}
                </span>
                <span className="flex items-center gap-1.5">
                  <Kbd>↵</Kbd>
                  {t.select}
                </span>
                <span className="ml-auto hidden items-center gap-1.5 sm:flex">
                  <Kbd>{isMac ? "⌘K" : "Ctrl K"}</Kbd>
                  {t.close}
                </span>
              </>
            )}
          </div>
        </motion.div>
      ) : null}
    </dialog>
  );
}
