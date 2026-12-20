"use client";

import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";
import "./academy.css";
import "./post.css";
import {
  addCursor,
  addMagnet,
  addParallax,
  addTilt,
  addVelocity,
  getMotion,
  onMotion,
  setMotion,
  setProgressEl,
  type Motion,
} from "./engine";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const STORAGE_KEY = "uva-academia-motion";

type CSSVars = CSSProperties & Record<`--${string}`, string | number | undefined>;

/* ───────────────────────── Shell ─────────────────────────
   Raíz de toda página de Academia: variables de tema, política de movimiento,
   barra de progreso, cursor y observador de secciones "vivas". */

export function AcademyShell({
  children,
  style,
  className = "",
  cursor = true,
}: {
  children: ReactNode;
  style?: CSSProperties;
  className?: string;
  cursor?: boolean;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const [fine, setFine] = useState(false);

  // Política de movimiento: preferencia guardada > preferencia del sistema > completo.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const initial = (): Motion => {
      let saved: string | null = null;
      try {
        saved = window.localStorage.getItem(STORAGE_KEY);
      } catch {
        /* almacenamiento bloqueado: se ignora */
      }
      if (saved === "paused" || saved === "calm" || saved === "full") return saved;
      return mq.matches ? "calm" : "full";
    };
    const apply = (m: Motion) => {
      root.dataset.motion = m;
    };
    setMotion(initial());
    apply(getMotion());
    const off = onMotion(apply);
    const onChange = () => {
      let saved: string | null = null;
      try {
        saved = window.localStorage.getItem(STORAGE_KEY);
      } catch {
        /* se ignora */
      }
      if (!saved) setMotion(mq.matches ? "calm" : "full");
    };
    mq.addEventListener("change", onChange);
    return () => {
      off();
      mq.removeEventListener("change", onChange);
    };
  }, []);

  // Secciones visibles: los bucles infinitos solo corren mientras se ven (ahorra batería y CPU).
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const secs = root.querySelectorAll<HTMLElement>(".ac-sec");
    if (typeof IntersectionObserver === "undefined") {
      secs.forEach((s) => (s.dataset.live = "1"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) (e.target as HTMLElement).dataset.live = e.isIntersecting ? "1" : "";
      },
      { rootMargin: "20% 0px 20% 0px" },
    );
    secs.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    setProgressEl(progressRef.current);
    return () => setProgressEl(null);
  }, []);

  // Red de seguridad: lo que quedó armado cerca del final de la página (el desplazamiento de entrada
  // lo deja fuera del viewport) se revela al llegar abajo, para que nunca quede contenido oculto.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const flush = () => {
      const bottom = window.innerHeight + (window.scrollY || 0) >= document.documentElement.scrollHeight - 12;
      if (!bottom) return;
      root.querySelectorAll<HTMLElement>('[data-r="arm"]').forEach((el) => {
        el.dataset.r = "in";
      });
    };
    window.addEventListener("scroll", flush, { passive: true });
    window.addEventListener("resize", flush);
    const t = window.setTimeout(flush, 800);
    return () => {
      window.removeEventListener("scroll", flush);
      window.removeEventListener("resize", flush);
      window.clearTimeout(t);
    };
  }, []);

  // Cursor propio solo con ratón (en táctil no existe el puntero: ahí mandan el toque y el balanceo).
  useEffect(() => {
    if (!cursor) return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setFine(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [cursor]);
  useEffect(() => {
    if (!fine || !cursorRef.current) return;
    return addCursor(cursorRef.current);
  }, [fine]);

  return (
    <div ref={rootRef} className={`ac ${className}`} data-motion="full" style={style}>
      <div className="ac-progress" aria-hidden="true">
        <div ref={progressRef} className="ac-progress__bar" />
      </div>
      {fine && <div ref={cursorRef} className="ac-cur" aria-hidden="true" />}
      {children}
    </div>
  );
}

/* ───────────────────── Pausar animaciones (WCAG 2.2.2) ───────────────────── */

export function MotionToggle({ className = "" }: { className?: string }) {
  const m = useSyncExternalStore(onMotion, getMotion, () => "full" as Motion);
  const LABEL: Record<Motion, string> = { full: "Completas", calm: "Suaves", paused: "Pausadas" };
  const NEXT: Record<Motion, Motion> = { full: "calm", calm: "paused", paused: "full" };
  const cycle = () => {
    const next = NEXT[m];
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* se ignora */
    }
    setMotion(next);
  };
  return (
    <button
      type="button"
      className={`ac-mtog ${className}`}
      onClick={cycle}
      data-state={m}
      aria-label={`Animaciones: ${LABEL[m].toLowerCase()}. Pulsa para cambiar a ${LABEL[NEXT[m]].toLowerCase()}.`}
      title={`Animaciones: ${LABEL[m].toLowerCase()} (pulsa para cambiar)`}
    >
      {m === "paused" ? (
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path d="M8 5v14l11-7z" fill="currentColor" />
        </svg>
      ) : m === "calm" ? (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
          <path d="M3 12c3-5 6-5 9 0s6 5 9 0" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
          <path d="M3 9c3-5 6-5 9 0s6 5 9 0M3 17c3-5 6-5 9 0s6 5 9 0" />
        </svg>
      )}
      <span className="ac-mtog__t" aria-hidden="true">
        {LABEL[m]}
      </span>
    </button>
  );
}

/* ───────────────────────── Reveal ─────────────────────────
   Visible por defecto (sin JS todo se ve). Al hidratar, lo que está bajo el pliegue
   se "arma" (oculto) y entra al cruzar el viewport; lo que ya se ve no parpadea. */

export function useReveal<T extends HTMLElement>(ref: { current: T | null }) {
  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.dataset.r = "in";
      return;
    }
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) {
      el.dataset.r = "in";
      return;
    }
    el.dataset.r = "arm";
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.dataset.r = "in";
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -3% 0px", threshold: 0.01 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
}

type RevealVariant = "up" | "down" | "left" | "right" | "scale" | "rotate" | "fade";

export function Reveal({
  as = "div",
  v = "up",
  d = 0,
  className = "",
  style,
  children,
  ...rest
}: {
  as?: ElementType;
  v?: RevealVariant;
  /** Retraso en ms (para escalonar hermanos). */
  d?: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  [key: string]: unknown;
}) {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  const Tag = as;
  return (
    <Tag ref={ref} className={`ac-r ac-r--${v} ${className}`} style={{ ...style, "--d": `${d}ms` } as CSSVars} {...rest}>
      {children}
    </Tag>
  );
}

/* ───────────────────────── Titular con etiquetas de marcador ───────────────────────── */

/**
 * Una línea del titular. `k` elige el color de la caja (por defecto crema con trazo rojo, como en
 * los carteles de referencia) y `s` la hace pequeña: sirve para conectores ("de", "en") que
 * cuelgan del extremo de la línea anterior.
 */
export type HeadlineLine = string | { t: string; k?: "hot" | "white" | "ink" | "red" | "blush" | "sun" | "green"; s?: boolean };

export function Headline({
  lines,
  as = "h2",
  align = "left",
  className = "",
  size = "xl",
}: {
  lines: HeadlineLine[];
  as?: "h1" | "h2" | "h3";
  align?: "left" | "center";
  className?: string;
  size?: "xxl" | "xl" | "lg" | "md" | "sm";
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  useReveal(ref);
  const Tag = as;
  const hang = lines.some((ln) => typeof ln !== "string" && ln.s);
  return (
    <Tag ref={ref} className={`ac-hl ac-hl--${size} ${align === "center" ? "ac-hl--c" : ""}${hang ? " ac-hl--hang" : ""} ${className}`}>
      {lines.map((ln, i) => {
      const t = typeof ln === "string" ? ln : ln.t;
      const k = typeof ln === "string" ? undefined : ln.k;
      const small = typeof ln === "string" ? false : !!ln.s;
      return (
        <span key={i} className={small ? "ac-hl__s" : undefined}>
          <span className={`ac-line ${k ? `ac-line--${k}` : ""}${small ? " ac-line--s" : ""}`} style={{ "--i": i } as CSSVars}>
            <span className="ac-line__in ac-loop">
              <span className="ac-line__bg" aria-hidden="true" />
              <span className="ac-line__tx">{t}</span>
            </span>
          </span>{" "}
        </span>
      );
      })}
    </Tag>
  );
}

/* ───────────────────────── Carrusel infinito ───────────────────────── */

export function Marquee({
  items,
  speed = 40,
  reverse = false,
  className = "",
  itemClassName = "",
  vel = true,
  label,
}: {
  items: ReactNode[];
  /** Segundos por vuelta completa. */
  speed?: number;
  reverse?: boolean;
  className?: string;
  itemClassName?: string;
  /** El carrusel se inclina un poco según la velocidad del scroll. */
  vel?: boolean;
  label?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!vel || !ref.current) return;
    return addVelocity(ref.current);
  }, [vel]);
  const group = (hidden: boolean) => (
    <div className="ac-mq__grp" aria-hidden={hidden || undefined}>
      {items.map((it, i) => (
        <div key={i} className={`ac-mq__it ${itemClassName}`}>
          {it}
        </div>
      ))}
    </div>
  );
  return (
    <div ref={ref} className={`ac-mq ${className}`} role={label ? "group" : undefined} aria-label={label}>
      <div className={`ac-mq__track ac-loop ${reverse ? "is-rev" : ""}`} style={{ "--dur": `${speed}s` } as CSSVars}>
        {group(false)}
        {group(true)}
      </div>
    </div>
  );
}

/* ───────────────────────── Contador ───────────────────────── */

const COUNT_RE = /^([+$]?)(\d{1,3}(?:[.,]\d{3})*|\d+)(?![\d/])([\s\S]*)$/;

export function CountUp({ value, className = "" }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const m = COUNT_RE.exec(value);
    if (!m) return;
    const [, pre, num, suf] = m;
    const target = parseInt(num.replace(/[.,]/g, ""), 10);
    if (!Number.isFinite(target) || target > 99999) return;
    const grouped = /[.,]/.test(num);
    const fmt = (n: number) => (grouped ? n.toLocaleString("es-CO") : String(n));
    let raf = 0;
    let started = false;
    const paint = (n: number) => {
      el.textContent = `${pre}${fmt(n)}${suf}`;
    };
    const run = () => {
      if (started) return;
      started = true;
      if (getMotion() === "paused") return paint(target);
      const t0 = performance.now();
      const dur = 1500;
      const step = (t: number) => {
        const p = Math.min(1, (t - t0) / dur);
        const e = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
        paint(Math.round(target * e));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    paint(0);
    if (typeof IntersectionObserver === "undefined") {
      paint(target);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          io.disconnect();
          run();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.textContent = value;
    };
  }, [value]);
  return (
    <span className={className}>
      <span ref={ref} aria-hidden="true">
        {value}
      </span>
      <span className="ac-sr">{value}</span>
    </span>
  );
}

/* ───────────────────────── Inclinación / Magnetismo / Parallax ───────────────────────── */

export function Tilt({
  children,
  className = "",
  max = 9,
  style,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    return addTilt(ref.current, max);
  }, [max]);
  return (
    <div ref={ref} className={`ac-tilt ${className}`} style={style}>
      {children}
    </div>
  );
}

export function Magnetic({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    return addMagnet(ref.current);
  }, []);
  return (
    <span ref={ref} className={`ac-mag ${className}`}>
      {children}
    </span>
  );
}

export function Parallax({
  children,
  speed = 0.12,
  className = "",
  style,
}: {
  children: ReactNode;
  speed?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!wrap.current || !inner.current) return;
    return addParallax(wrap.current, inner.current, speed);
  }, [speed]);
  return (
    <div ref={wrap} className={`ac-px ${className}`} style={style}>
      <div ref={inner} className="ac-px__in">
        {children}
      </div>
    </div>
  );
}

/* ───────────────────────── Piezas gráficas (server-safe en sustancia) ───────────────────────── */

/** Texto en círculo que gira (sello). */
export function SpinBadge({ text, children, className = "" }: { text: string; children?: ReactNode; className?: string }) {
  const id = "sp" + useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <div className={`ac-spin ${className}`} aria-hidden="true">
      <svg viewBox="0 0 200 200" className="ac-spin__svg ac-loop">
        <defs>
          <path id={id} d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" />
        </defs>
        <text className="ac-spin__tx">
          <textPath href={`#${id}`} textLength="470" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <div className="ac-spin__mid">{children}</div>
    </div>
  );
}

/** Trazo ondulado que se dibuja (subrayado a mano). */
export function Squiggle({ className = "" }: { className?: string }) {
  return (
    <svg className={`ac-sq ${className}`} viewBox="0 0 240 16" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d="M3 9 C 22 1, 38 15, 58 8 S 96 2, 116 9 S 154 15, 176 8 S 216 3, 237 8" pathLength="1" />
    </svg>
  );
}

/** Fondo vivo: arcos y resplandores con grano de película. */
export function Aurora({ className = "" }: { className?: string }) {
  return (
    <div className={`ac-aurora ${className}`} aria-hidden="true">
      <div className="ac-blob ac-blob--a ac-loop" />
      <div className="ac-blob ac-blob--b ac-loop" />
      <div className="ac-blob ac-blob--c ac-loop" />
      <div className="ac-rings ac-loop" />
      <div className="ac-grain" />
    </div>
  );
}

/* ───────────────────── Vídeo demostrativo en bucle ─────────────────────
   Es contenido (muestra el resultado de la IA), así que corre también en modo "suave";
   se detiene si la persona pausa las animaciones y no corre mientras está fuera de pantalla. */

export function AutoVideo({
  sources,
  className = "",
  onPlay,
  label,
}: {
  sources: { src: string; type: string }[];
  className?: string;
  onPlay?: () => void;
  label: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const tracked = useRef(false);
  const m = useSyncExternalStore(onMotion, getMotion, () => "full" as Motion);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.25 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const visible = seen || typeof IntersectionObserver === "undefined";
    if (visible && m !== "paused") {
      const p = v.play();
      if (p) p.catch(() => undefined);
    } else {
      v.pause();
    }
  }, [seen, m]);
  return (
    <video ref={ref} className={className} muted loop playsInline preload="metadata"
      onPlay={() => {
        // el bucle pausa y reanuda fuera de pantalla: la analítica cuenta cada vídeo una sola vez
        if (tracked.current) return;
        tracked.current = true;
        onPlay?.();
      }} aria-label={label}>
      {sources.map((s) => (
        <source key={s.type} src={s.src} type={s.type} />
      ))}
    </video>
  );
}
