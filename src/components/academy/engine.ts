/**
 * Motor de movimiento de la Academia (solo cliente).
 *
 * Un único bucle requestAnimationFrame para todo lo que depende del scroll o del puntero:
 *  - el scroll se amortigua (damping exponencial por tiempo): la rueda del ratón da saltos y
 *    los efectos ligados a ella no deben copiarlos;
 *  - solo se escribe `transform` (nunca propiedades que repinten);
 *  - el bucle se duerme solo cuando nada se está moviendo y despierta con scroll/puntero.
 *
 * Política de movimiento (`Motion`):
 *  - "full"   : todo activo (por defecto, en cualquier dispositivo).
 *  - "calm"   : el sistema pide menos movimiento (prefers-reduced-motion). Se quitan parallax,
 *               inclinaciones y desplazamientos grandes; siguen los fundidos y los carruseles lentos.
 *  - "paused" : la persona pulsó "Pausar animaciones" (WCAG 2.2.2). Todo queda quieto.
 */

export type Motion = "full" | "calm" | "paused";

let motion: Motion = "full";
const motionListeners = new Set<(m: Motion) => void>();

export const getMotion = (): Motion => motion;

export function setMotion(next: Motion) {
  if (next === motion) return;
  motion = next;
  motionListeners.forEach((fn) => fn(next));
  wake();
}

export function onMotion(fn: (m: Motion) => void): () => void {
  motionListeners.add(fn);
  return () => {
    motionListeners.delete(fn);
  };
}

/* ───────────── bucle de fotogramas ───────────── */

type Frame = (dt: number, t: number) => boolean; // true = necesita otro fotograma
const frames = new Set<Frame>();
let raf = 0;
let last = 0;

function tick(t: number) {
  raf = 0;
  const dt = last ? Math.min(64, t - last) : 16;
  last = t;
  let alive = false;
  frames.forEach((fn) => {
    if (fn(dt, t)) alive = true;
  });
  if (alive) raf = requestAnimationFrame(tick);
  else last = 0;
}

export function wake() {
  if (raf || frames.size === 0 || typeof window === "undefined") return;
  raf = requestAnimationFrame(tick);
}

export function addFrame(fn: Frame): () => void {
  frames.add(fn);
  wake();
  return () => {
    frames.delete(fn);
  };
}

/* ───────────── scroll amortiguado ───────────── */

const scroll = { target: 0, current: 0, vel: 0, ready: false };

function readScroll() {
  scroll.target = window.scrollY || window.pageYOffset || 0;
}

function ensureScroll() {
  if (scroll.ready) return;
  scroll.ready = true;
  readScroll();
  scroll.current = scroll.target;
  window.addEventListener(
    "scroll",
    () => {
      readScroll();
      wake();
    },
    { passive: true },
  );
  window.addEventListener("resize", () => {
    measureAll();
    wake();
  });
  addFrame(scrollFrame);
}

const lerpT = (dt: number, ms: number) => 1 - Math.exp(-dt / ms);

/* ── parallax ── */

type PItem = {
  wrap: HTMLElement;
  el: HTMLElement;
  speed: number;
  max: number;
  docY: number;
  visible: boolean;
};
const pItems = new Set<PItem>();
let io: IntersectionObserver | null = null;
const pByWrap = new WeakMap<Element, PItem>();

function measure(p: PItem) {
  const r = p.wrap.getBoundingClientRect();
  p.docY = r.top + (window.scrollY || 0) + r.height / 2;
}
function measureAll() {
  pItems.forEach(measure);
}

function ensureIO() {
  if (io || typeof IntersectionObserver === "undefined") return;
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const p = pByWrap.get(e.target);
        if (!p) continue;
        p.visible = e.isIntersecting;
        if (e.isIntersecting) measure(p);
      }
      wake();
    },
    { rootMargin: "25% 0px 25% 0px" },
  );
}

export function addParallax(wrap: HTMLElement, el: HTMLElement, speed: number, max = 140): () => void {
  ensureScroll();
  ensureIO();
  const p: PItem = { wrap, el, speed, max, docY: 0, visible: !io, };
  measure(p);
  pItems.add(p);
  pByWrap.set(wrap, p);
  io?.observe(wrap);
  wake();
  return () => {
    pItems.delete(p);
    io?.unobserve(wrap);
    el.style.transform = "";
  };
}

/* ── elementos que reaccionan a la velocidad del scroll (carruseles) ── */

type VItem = { el: HTMLElement; skew: number };
const vItems = new Set<VItem>();

export function addVelocity(el: HTMLElement): () => void {
  ensureScroll();
  const v: VItem = { el, skew: 0 };
  vItems.add(v);
  return () => {
    vItems.delete(v);
    el.style.transform = "";
  };
}

/* ── barra de progreso de lectura ── */

let progressEl: HTMLElement | null = null;
export function setProgressEl(el: HTMLElement | null) {
  progressEl = el;
  if (el) {
    ensureScroll();
    wake();
  }
}

function scrollFrame(dt: number): boolean {
  const k = lerpT(dt, 120);
  const prev = scroll.current;
  scroll.current += (scroll.target - scroll.current) * k;
  if (Math.abs(scroll.target - scroll.current) < 0.05) scroll.current = scroll.target;
  scroll.vel = scroll.current - prev;

  const full = motion === "full";
  let busy = Math.abs(scroll.target - scroll.current) > 0.05;

  if (progressEl) {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const p = Math.min(1, Math.max(0, scroll.current / max));
    progressEl.style.transform = `scaleX(${p})`;
  }

  const vh = window.innerHeight;
  pItems.forEach((p) => {
    if (!p.visible) return;
    if (!full) {
      if (p.el.style.transform) p.el.style.transform = "";
      return;
    }
    let y = (scroll.current + vh / 2 - p.docY) * p.speed;
    y = Math.max(-p.max, Math.min(p.max, y));
    p.el.style.transform = `translate3d(0,${y.toFixed(2)}px,0)`;
  });

  vItems.forEach((v) => {
    const target = full ? Math.max(-7, Math.min(7, scroll.vel * -0.22)) : 0;
    v.skew += (target - v.skew) * lerpT(dt, 140);
    if (Math.abs(v.skew) < 0.01 && target === 0) {
      if (v.el.style.transform) v.el.style.transform = "";
    } else {
      v.el.style.transform = `skewX(${v.skew.toFixed(3)}deg)`;
      busy = true;
    }
  });

  return busy;
}

/* ───────────── inclinación y magnetismo (puntero) ───────────── */

/** Inclinación 3D hacia el puntero (o el dedo), con brillo que sigue el contacto. */
export function addTilt(el: HTMLElement, max = 9): () => void {
  let tx = 0;
  let ty = 0;
  let cx = 0;
  let cy = 0;
  let mx = 0.5;
  let my = 0.5;
  let active = false;

  const frame: Frame = (dt) => {
    const k = lerpT(dt, 90);
    cx += (tx - cx) * k;
    cy += (ty - cy) * k;
    // cx sigue al eje X del puntero (giro alrededor de Y); cy al eje Y (giro alrededor de X)
    el.style.setProperty("--rx", cy.toFixed(2));
    el.style.setProperty("--ry", cx.toFixed(2));
    el.style.setProperty("--mx", mx.toFixed(3));
    el.style.setProperty("--my", my.toFixed(3));
    el.style.setProperty("--glare", active ? "1" : "0");
    return Math.abs(tx - cx) > 0.02 || Math.abs(ty - cy) > 0.02 || active;
  };

  const onMove = (e: PointerEvent) => {
    if (motion !== "full") return;
    const r = el.getBoundingClientRect();
    mx = (e.clientX - r.left) / r.width;
    my = (e.clientY - r.top) / r.height;
    tx = (mx - 0.5) * 2 * max; // rotateY
    ty = -(my - 0.5) * 2 * max; // rotateX
    active = true;
    wake();
  };
  const onLeave = () => {
    tx = 0;
    ty = 0;
    active = false;
    wake();
  };

  el.addEventListener("pointermove", onMove);
  el.addEventListener("pointerdown", onMove);
  el.addEventListener("pointerleave", onLeave);
  el.addEventListener("pointercancel", onLeave);
  el.addEventListener("pointerup", onLeave);
  const off = addFrame(frame);
  return () => {
    el.removeEventListener("pointermove", onMove);
    el.removeEventListener("pointerdown", onMove);
    el.removeEventListener("pointerleave", onLeave);
    el.removeEventListener("pointercancel", onLeave);
    el.removeEventListener("pointerup", onLeave);
    off();
  };
}

/** El elemento se acerca al puntero cuando este pasa cerca (solo con ratón). */
export function addMagnet(el: HTMLElement, radius = 120, pull = 0.32): () => void {
  let tx = 0;
  let ty = 0;
  let cx = 0;
  let cy = 0;
  const frame: Frame = (dt) => {
    const k = lerpT(dt, 110);
    cx += (tx - cx) * k;
    cy += (ty - cy) * k;
    el.style.transform = Math.abs(cx) + Math.abs(cy) < 0.05 && tx === 0 && ty === 0 ? "" : `translate3d(${cx.toFixed(2)}px,${cy.toFixed(2)}px,0)`;
    return Math.abs(tx - cx) > 0.05 || Math.abs(ty - cy) > 0.05;
  };
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || motion !== "full") return;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    const d = Math.hypot(dx, dy);
    if (d < radius + Math.max(r.width, r.height) / 2) {
      tx = dx * pull;
      ty = dy * pull;
    } else {
      tx = 0;
      ty = 0;
    }
    wake();
  };
  window.addEventListener("pointermove", onMove, { passive: true });
  const off = addFrame(frame);
  return () => {
    window.removeEventListener("pointermove", onMove);
    off();
    el.style.transform = "";
  };
}

/** Anillo que sigue al puntero (solo dispositivos con ratón). */
export function addCursor(el: HTMLElement): () => void {
  let x = -100;
  let y = -100;
  let cx = -100;
  let cy = -100;
  let shown = false;
  const frame: Frame = (dt) => {
    const k = lerpT(dt, 70);
    cx += (x - cx) * k;
    cy += (y - cy) * k;
    el.style.transform = `translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0)`;
    return Math.abs(x - cx) > 0.2 || Math.abs(y - cy) > 0.2;
  };
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    x = e.clientX;
    y = e.clientY;
    if (!shown) {
      shown = true;
      cx = x;
      cy = y;
      el.dataset.on = "1";
    }
    const hot = (e.target as Element | null)?.closest?.("a,button,summary,input,label,[data-cur]");
    el.dataset.hot = hot ? "1" : "";
    wake();
  };
  const onOut = (e: PointerEvent) => {
    if (e.relatedTarget === null) {
      shown = false;
      el.dataset.on = "";
    }
  };
  window.addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("pointerout", onOut as EventListener);
  const off = addFrame(frame);
  return () => {
    window.removeEventListener("pointermove", onMove);
    document.removeEventListener("pointerout", onOut as EventListener);
    off();
  };
}
