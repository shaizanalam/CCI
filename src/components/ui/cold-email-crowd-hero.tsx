"use client";

/* Mentorship-led academic hero: students walk past, a learning signal appears,
   a tailored study plan is composed, guidance is sent along an arc, and the
   verified board or entrance outcome comes back. */
import { useEffect, useRef } from "react";
import { animate, stagger } from "motion";
import { BookOpen, GraduationCap, Phone } from "lucide-react";

/* CCI student crowd illustrations (extracted transparent PNGs in public/peeps) */
const PEEPS = Array.from({ length: 14 }, (_, i) => `/peeps/student-${String(i + 1).padStart(2, "0")}.png`);

export type Reach = {
  tag: string;
  tc: "caution" | "route" | "plain";
  signal: string;
  lab: string;
  line: string;
  rtag: string;
  rc: "caution" | "route" | "plain";
  reply: string;
};

const DEFAULT_DATA: Reach[] = [
  {
    tag: "Class 10th",
    tc: "caution",
    signal: "Sara Shireen · Maths & Science revision",
    lab: "1-on-1 · Doubt Desk",
    line: "NCERT drill & board step-marking —",
    rtag: "98.0% Board",
    rc: "route",
    reply: "97 in Maths, 95 in Science, 100 in SST",
  },
  {
    tag: "NEET-UG",
    tc: "route",
    signal: "Line-by-line NCERT Biology test prep",
    lab: "Sunday · Mock Test",
    line: "720-mark simulated paper + error log —",
    rtag: "Top Batch",
    rc: "route",
    reply: "Assertion-Reason accuracy reached 94%",
  },
  {
    tag: "Class 10th",
    tc: "caution",
    signal: "Aaliya · Weekly test series feedback",
    lab: "Batch · Max 24",
    line: "Targeted weak-topic remedial sheet —",
    rtag: "92.0% Board",
    rc: "route",
    reply: "94 in Maths — weekly tests helped most",
  },
  {
    tag: "Class 12th",
    tc: "plain",
    signal: "Sakshi · PCM numericals & board prep",
    lab: "Mentor · Er. Saurabh",
    line: "Daily Practice Problems & lab viva —",
    rtag: "87.0% Board",
    rc: "caution",
    reply: "88 in SST, 87 in Science, 86 in Maths",
  },
];

const CSS = `
.rch {
  --base: #f4efe4;
  --surface: #fffdf9;
  --raised: #ebe3d3;
  --ac: 15, 36, 68;
  --route: rgb(var(--ac));
  --route2: #1a3a6b;
  --tint: #e3eaf4;
  --rline: rgba(217, 155, 38, 0.36);
  --panel: #ffffff;
  --ink: #16181d;
  --ink2: #4a463f;
  --muted: #6e675d;
  --hairline: rgba(15, 36, 68, 0.12);
  position: relative;
  width: 100%;
  min-height: 780px;
  height: calc(100dvh - 100px);
  max-height: 920px;
  overflow: hidden;
  background: var(--base);
  color: var(--ink);
  font-family: var(--font-body, 'DM Sans', ui-sans-serif, system-ui, sans-serif);
  -webkit-font-smoothing: antialiased;
}
.rch, .rch * { box-sizing: border-box; }
.rch a { color: inherit; text-decoration: none; }
.rch .bg {
  position: absolute;
  inset: 0;
  overflow: hidden;
  background: linear-gradient(180deg, #faf6ee 0%, #f3ecde 52%, #dfe8f2 100%);
  background-image:
    radial-gradient(circle at 50% 0%, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0) 62%),
    linear-gradient(180deg, #faf6ee 0%, #f2ead9 54%, #dce6f2 100%);
}
.rch .bg::after {
  content: "";
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(15, 36, 68, 0.08) 1px, transparent 1px);
  background-size: 24px 24px;
  mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.45) 0%, rgba(0, 0, 0, 0) 72%);
  pointer-events: none;
}
.rch .dome {
  position: absolute;
  left: -24%;
  right: -24%;
  top: -48%;
  height: 102%;
  border-radius: 50%;
  background: radial-gradient(closest-side, rgba(255, 253, 249, 0.96) 62%, rgba(255, 253, 249, 0.65) 82%, rgba(244, 239, 228, 0) 100%);
}
.rch .fx { position: absolute; z-index: 3; left: 0; top: 0; width: 100%; height: 100%; pointer-events: none; }
.rch .nav { position: absolute; z-index: 10; top: 0; left: 0; right: 0; height: 64px; border-bottom: 1px solid var(--hairline); }
.rch .nav .in { max-width: 1280px; height: 100%; margin: 0 auto; padding: 0 24px; display: flex; align-items: center; justify-content: space-between; }
.rch .brand { display: inline-flex; align-items: center; gap: 10px; font-size: 16px; font-weight: 600; letter-spacing: -0.01em; color: var(--ink); }
.rch .links { display: flex; gap: 24px; font-size: 14px; color: var(--ink2); }
.rch .links a { transition: color 0.18s ease; }
.rch .links a:hover { color: var(--ink); }
.rch .acts { display: flex; align-items: center; gap: 8px; }
.rch .btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 36px;
  padding: 0 16px;
  border-radius: 8px;
  border: 1px solid var(--hairline);
  background: var(--surface);
  color: var(--ink);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.18s ease, border-color 0.18s ease, transform 0.12s ease;
}
.rch .btn:hover { background: var(--raised); }
.rch .btn:active { transform: scale(0.985); }
.rch .btn:focus-visible { outline: 2px solid var(--route); outline-offset: 2px; }
.rch .btn.ghost { border-color: transparent; background: transparent; color: var(--ink2); }
.rch .btn.ghost:hover { color: var(--ink); background: rgba(31, 27, 22, 0.04); }
.rch .btn.pri {
  border-color: transparent;
  background: var(--route);
  color: #ffffff;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12);
}
.rch .btn.pri:hover { background: var(--route2); }

.rch .hero {
  position: relative;
  z-index: 6;
  max-width: 820px;
  margin: 0 auto;
  padding: 40px 24px 0;
  text-align: center;
}
.rch.has-nav .hero { padding-top: 96px; }

.rch .kick {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 500;
  color: var(--ink2);
  font-variant-numeric: tabular-nums;
}
.rch .kick-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #b8862d;
}
.rch h1 {
  margin: 14px auto 0;
  max-width: 18ch;
  font-family: var(--font-heading, 'Playfair Display', ui-serif, Georgia, serif);
  font-size: clamp(2.35rem, 4.6vw, 4.15rem);
  line-height: 1.08;
  letter-spacing: -0.015em;
  font-weight: 500;
  color: var(--ink);
  text-wrap: balance;
}
.rch h1 .w { display: inline-block; }
.rch .ph { position: relative; white-space: nowrap; }
.rch .ph::after {
  content: "";
  position: absolute;
  z-index: -1;
  left: -0.04em;
  right: -0.04em;
  bottom: 0.08em;
  height: 0.28em;
  border-radius: 4px;
  background: var(--rline);
  transform: scaleX(0);
  transform-origin: 0 50%;
  opacity: 0;
}
.rch .ph.hit::after { animation: rch-mark 1.8s cubic-bezier(0.5, 0, 0.2, 1); }
.rch .ph.lit::after { transform: none; opacity: 1; }
@keyframes rch-mark {
  0% { transform: scaleX(0); opacity: 1; }
  28% { transform: scaleX(1); opacity: 1; }
  76% { transform: scaleX(1); opacity: 1; }
  100% { transform: scaleX(1); opacity: 0; }
}
.rch .lead {
  max-width: 54ch;
  margin: 20px auto 0;
  font-size: 17px;
  line-height: 1.62;
  color: var(--ink2);
  font-weight: 400;
  text-wrap: pretty;
}
.rch .ctas {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 24px;
}
.rch .ctas .btn {
  height: 44px;
  padding: 0 20px;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 500;
}

.rch .stage {
  position: relative;
  z-index: 5;
  margin: 28px auto 0;
  width: 100%;
  height: 92px;
  pointer-events: none;
}
.rch .beacon {
  position: relative;
  margin: 0 auto;
  width: 52px;
  height: 52px;
}
.rch .btile {
  width: 100%;
  height: 100%;
  border-radius: 14px;
  background: var(--route);
  color: #ffffff;
  display: grid;
  place-items: center;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16), 0 0 0 4px var(--base), 0 8px 24px rgba(15, 36, 68, 0.14);
}
.rch .compose {
  position: absolute;
  left: 50%;
  top: 64px;
  pointer-events: none;
}
.rch .cen { position: absolute; left: 0; top: 0; transform: translateX(-50%); width: max-content; max-width: calc(100vw - 32px); }
.rch .cbox {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 32px;
  padding: 0 12px 0 4px;
  border-radius: 8px;
  background: var(--panel);
  border: 1px solid var(--hairline);
  box-shadow: 0 8px 24px rgba(31, 27, 22, 0.08);
  font-size: 13px;
  color: var(--ink);
  white-space: nowrap;
  transform: scale(0);
  transform-origin: 50% 0;
}
.rch .cbox .lab {
  height: 22px;
  padding: 0 8px;
  border-radius: 5px;
  background: var(--tint);
  color: var(--route);
  font: 500 11px/22px "JetBrains Mono", ui-monospace, monospace;
}
.rch .caret { width: 1.5px; height: 14px; margin-left: -4px; background: var(--route); animation: rch-blink 1s steps(1) infinite; }
@keyframes rch-blink { 50% { opacity: 0; } }

.rch .crowd {
  position: absolute;
  z-index: 2;
  left: 0;
  right: 0;
  top: 500px;
  bottom: 0;
  pointer-events: none;
}
.rch.has-nav .crowd { top: 556px; }
.rch .pw { position: absolute; left: 0; }
.rch .pe { width: 100%; height: 100%; will-change: transform; transform-origin: 50% 88%; }
.rch .hp { position: relative; width: 100%; height: 100%; }
.rch .pw img { display: block; width: 100%; height: 100%; transition: filter 0.45s ease, transform 0.5s cubic-bezier(0.2, 0.7, 0.2, 1); }
.rch .ok {
  position: absolute;
  left: 64%;
  top: 8%;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--route);
  color: #ffffff;
  box-shadow: 0 0 0 2px var(--base), 0 4px 10px rgba(15, 36, 68, 0.2);
  display: grid;
  place-items: center;
  transform: scale(0);
  transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.rch .pw.done .ok { transform: scale(1); }

.rch .tip { position: absolute; z-index: 4; left: 0; top: 0; pointer-events: none; will-change: transform; }
.rch .tip .cen { top: auto; bottom: 0; }
.rch .tbox {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  height: 36px;
  padding: 0 12px 0 6px;
  border-radius: 10px;
  background: var(--panel);
  border: 1px solid var(--hairline);
  box-shadow: 0 8px 24px rgba(31, 27, 22, 0.08), 0 1px 2px rgba(31, 27, 22, 0.04);
  font-size: 13px;
  font-weight: 500;
  color: var(--ink);
  white-space: nowrap;
  transform: scale(0);
  transform-origin: 50% 100%;
  font-variant-numeric: tabular-nums;
}
.rch .tbox::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: -5px;
  width: 9px;
  height: 9px;
  margin-left: -5px;
  background: var(--panel);
  border-right: 1px solid var(--hairline);
  border-bottom: 1px solid var(--hairline);
  transform: rotate(45deg);
}
.rch .tbox.reply { font-weight: 400; }
.rch .tg {
  display: inline-flex;
  align-items: center;
  height: 22px;
  padding: 0 8px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
}
.rch .tg.caution { color: #7a5a12; background: #fbf3db; }
.rch .tg.route { color: #166534; background: #dcfce7; }
.rch .tg.plain { color: #5e554a; background: #efe9df; }

@media (max-width: 768px) {
  .rch { min-height: 0; height: auto; max-height: none; padding-bottom: 0; }
  .rch .hero { padding: 28px 16px 0; }
  .rch.has-nav .hero { padding-top: 80px; }
  .rch .lead { font-size: 15px; margin-top: 14px; }
  .rch .ctas { margin-top: 20px; gap: 10px; }
  .rch .ctas .btn { width: 100%; max-width: 320px; height: 44px; }
  .rch .stage { margin-top: 24px; height: 84px; }
  .rch .cbox { max-width: calc(100vw - 24px); overflow: hidden; }
  .rch .cbox .txt { overflow: hidden; text-overflow: ellipsis; }
  .rch .tbox { max-width: calc(100vw - 28px); overflow: hidden; text-overflow: ellipsis; font-size: 12px; height: 32px; padding: 0 10px 0 5px; }
  .rch .crowd { position: relative; top: auto; bottom: auto; height: 250px; margin-top: 8px; }
  .rch.has-nav .crowd { top: auto; }
  .rch .links { display: none; }
}
@media (prefers-reduced-transparency: reduce) {
  .rch .cbox, .rch .tbox { background: #fdfbf7; }
}
@media (prefers-reduced-motion: reduce) {
  .rch * { animation: none !important; transition: none !important; }
}
`;

export interface ColdEmailCrowdHeroProps {
  brand?: string;
  kicker?: string;
  headlineStart?: string;
  headlineHighlight?: string;
  headlineMiddle?: string;
  headlineEnd?: string;
  lead?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  primaryHref?: string;
  secondaryHref?: string;
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
  showNav?: boolean;
  data?: Reach[];
  className?: string;
}

export function ColdEmailCrowdHero({
  brand = "Chhattisgarh Coaching Institute",
  kicker = "Mathpurena, Raipur · CBSE, ICSE, CG Board, NEET & JEE",
  headlineStart = "Focused batches",
  headlineHighlight = "that",
  headlineMiddle = "build",
  headlineEnd = "real rankers",
  lead = "Max 24 students per classroom, weekly exam-pattern tests, and 1-on-1 doubt desks led by Er. Saurabh Sir. Attend a 4-day free demo before enrolling.",
  primaryLabel = "Explore courses",
  secondaryLabel = "Book 4-day free demo",
  primaryHref = "#courses",
  secondaryHref = "#contact",
  onPrimaryClick,
  onSecondaryClick,
  showNav = false,
  data = DEFAULT_DATA,
  className = "",
}: ColdEmailCrowdHeroProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current!;
    const $ = (s: string) => root.querySelector(s) as HTMLElement;
    const frozen = !!navigator.webdriver || matchMedia("(prefers-reduced-motion: reduce)").matches;
    const A: typeof animate | null = frozen ? null : animate;
    let seed = frozen ? 11 : (Math.random() * 1e9) | 0;
    const rnd = () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const ease = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);

    const fx = $(".fx") as HTMLCanvasElement;
    const g = fx.getContext("2d")!;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    let W = root.clientWidth;
    let H = root.clientHeight;

    const stageEl = $(".stage");
    const beaconEl = $(".beacon");
    const crowdEl = $(".crowd");
    const getLayout = () => {
      const BY = stageEl && beaconEl ? stageEl.offsetTop + beaconEl.offsetTop + beaconEl.offsetHeight / 2 : 395;
      const TOP = crowdEl ? crowdEl.offsetTop : 500;
      const BH = Math.max(240, H - TOP);
      return { BY, TOP, BH };
    };

    const size = () => {
      W = root.clientWidth;
      H = root.clientHeight;
      fx.width = W * dpr;
      fx.height = H * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(root);

    const AC = getComputedStyle(root).getPropertyValue("--ac").trim() || "15, 36, 68";
    const COL = `rgb(${AC})`;
    const al = (o: number) => `rgba(${AC},${o})`;

    const crowd = crowdEl;
    const P: any[] = [];
    crowd.innerHTML = "";
    const fade = (p: any) =>
      `opacity(${(0.84 + 0.16 * p.depth).toFixed(2)})`;

    function place(p: any, anywhere: boolean) {
      p.t = 30 + rnd() * 54;
      p.depth = (p.t - 30) / 54;
      const scale = W < 640 ? 0.72 : 1;
      p.w = (140 + (p.t - 30) * 2.4) * scale;
      p.h = p.w * 1.35;
      p.dir = rnd() < 0.5 ? 1 : -1;
      p.speed = 104 / (12 + rnd() * 26);
      p.x = anywhere ? -4 + rnd() * 108 : p.dir > 0 ? -10 : 110;
      p.v = 1;
      p.state = "walk";
      p.reached = false;
      p.ph = rnd() * 6.283;
      p.f = 1.5 + p.speed * 0.22;
      p.bob = 0;
      p.px = (p.x / 100) * W;
      p.el.className = "pw";
      p.el.style.cssText = `top:${p.t.toFixed(2)}%;width:${p.w.toFixed(1)}px;height:${p.h.toFixed(1)}px;z-index:${p.t | 0}`;
      p.img.src = PEEPS[(rnd() * PEEPS.length) | 0];
      p.img.style.filter = fade(p);
      p.img.style.transform = `scaleX(${p.dir})`;
    }

    const okIconMarkup = `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`;
    const count = W < 640 ? 24 : 38;
    for (let i = 0; i < count; i++) {
      const el = document.createElement("div");
      el.innerHTML = `<div class="pe"><div class="hp"><img alt="" draggable="false" decoding="async"><i class="ok">${okIconMarkup}</i></div></div>`;
      crowd.appendChild(el);
      const p = {
        el,
        pe: el.firstChild as HTMLElement,
        hp: el.firstChild!.firstChild as HTMLElement,
        img: el.querySelector("img")!,
      };
      place(p, true);
      P.push(p);
    }

    const head = (p: any) => {
      const { TOP, BH } = getLayout();
      return [p.px, TOP + (BH * p.t) / 100 - p.h / 2 + p.h * 0.3 + p.bob];
    };

    const S: any[] = [0, 1, 2].map(() => {
      const tip = document.createElement("div");
      tip.className = "tip";
      tip.innerHTML = '<div class="cen"><div class="tbox"></div></div>';
      root.appendChild(tip);
      return { tip, box: tip.querySelector(".tbox"), p: null };
    });

    const btile = $(".btile");
    const cbox = $(".cbox");
    const clab = $(".cbox .lab");
    const ctxt = $(".cbox .txt");
    let comp: any = null;

    const pop = (el: HTMLElement, on: boolean) => {
      if (A)
        A(
          el,
          { scale: on ? [0.92, 1] : [1, 0.92], opacity: on ? [0, 1] : [1, 0] },
          on
            ? { type: "spring", stiffness: 320, damping: 32 }
            : { duration: 0.18, ease: [0.2, 0.7, 0.2, 1] }
        );
      else {
        el.style.transform = `scale(${on ? 1 : 0})`;
        el.style.opacity = on ? "1" : "0";
      }
    };

    const flip = (s: any) => {
      const d = s.d;
      const set = () => {
        s.box.className = "tbox reply";
        s.box.innerHTML = `<span class="tg ${d.rc}">${d.rtag}</span>${d.reply}`;
      };
      if (A) {
        A(s.box, { rotateX: [0, 90] }, { duration: 0.14, ease: "easeIn" }).then(() => {
          set();
          A(s.box, { rotateX: [-90, 0] }, { duration: 0.24, ease: [0.2, 0.7, 0.2, 1] });
        });
      } else {
        set();
      }
    };

    const hop = (p: any) => {
      if (A) A(p.hp, { y: [0, -18, 0] }, { duration: 0.5, ease: [0.2, 0.7, 0.2, 1] });
    };
    const bump = (k: number) => {
      if (A) A(btile, { scale: [1, k, 1] }, { duration: 0.35, ease: [0.2, 0.7, 0.2, 1] });
    };
    const hit = (c: string) => {
      if (frozen) return;
      const e = $("." + c);
      if (!e) return;
      e.classList.remove("hit");
      void e.offsetWidth;
      e.classList.add("hit");
    };

    let side = 1;
    let di = 0;
    let nextAt = 0.6;

    function pick() {
      const isMob = W < 640;
      const act = S.filter((s) => s.p).map((s) => s.p.px);
      if (isMob && act.length >= 1) return null;
      const cx = W / 2;
      const minGap = isMob ? 180 : 380;
      const ok = (p: any) => {
        if (p.state !== "walk" || p.reached || p.t < 26) return false;
        const f = p.px + ((p.dir * p.speed) / 100) * W * 2.4;
        return (
          p.px > W * 0.16 &&
          p.px < W * 0.84 &&
          f > W * 0.1 &&
          f < W * 0.9 &&
          (isMob || Math.abs(p.px - cx) > 120) &&
          act.every((a) => Math.abs(a - p.px) > minGap)
        );
      };
      let c = P.filter(ok);
      const pref = c.filter((p) => (p.px - cx) * side > 0);
      if (pref.length) c = pref;
      if (!c.length) return null;
      side = -side;
      return c[(rnd() * c.length) | 0];
    }

    function start(now: number) {
      const s = S.find((s) => !s.p);
      if (!s) {
        nextAt = now + 0.2;
        return;
      }
      const p = pick();
      if (!p) {
        nextAt = now + 0.3;
        return;
      }
      s.p = p;
      s.d = data[di++ % data.length];
      s.t0 = now;
      s.st = 0;
      s.ly = 0;
      nextAt = now + 2.4;
      p.state = "locked";
      p.el.style.zIndex = 200;
      p.img.style.filter = "none";
      p.img.style.transform = `scaleX(${p.dir}) scale(1.06)`;
    }

    const noteCard = (x: number, y: number, rot: number, sc: number) => {
      g.save();
      g.translate(x, y);
      g.rotate(rot);
      g.scale(sc, sc);
      g.globalAlpha = 1;
      g.setLineDash([]);
      g.shadowColor = al(0.28);
      g.shadowBlur = 12;
      g.fillStyle = "#fdfbf7";
      g.strokeStyle = COL;
      g.lineWidth = 1.8;
      g.lineJoin = "round";
      g.beginPath();
      g.roundRect(-14, -10, 28, 20, 4);
      g.fill();
      g.shadowBlur = 0;
      g.stroke();
      g.beginPath();
      g.moveTo(-11, -7);
      g.lineTo(0, 2);
      g.lineTo(11, -7);
      g.stroke();
      g.restore();
    };

    function drawReach(s: any, a: number, now: number, hx: number, hy: number) {
      const p = s.p;
      const { BY } = getLayout();
      const P0 = [W / 2, BY];
      const P1 = [(P0[0] + hx) / 2, Math.min(BY, hy) - (26 + Math.abs(hx - P0[0]) * 0.07)];
      const B = (u: number) => {
        const v = 1 - u;
        return [
          v * v * P0[0] + 2 * v * u * P1[0] + u * u * hx,
          v * v * P0[1] + 2 * v * u * P1[1] + u * u * hy,
        ];
      };
      const seg = (u0: number, u1: number, n: number) => {
        g.beginPath();
        for (let i = 0; i <= n; i++) {
          const q = B(u0 + ((u1 - u0) * i) / n);
          i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]);
        }
        g.stroke();
      };

      g.strokeStyle = COL;
      g.lineCap = "round";
      if (a < 3.75) {
        const R = p.w * 0.27;
        const k = Math.min(1, a / 0.5);
        const e = 1 - Math.pow(1 - k, 3);
        g.save();
        g.translate(hx, hy);
        g.rotate(now * 1.1);
        g.globalAlpha = 0.85 * k;
        g.lineWidth = 1.8;
        g.setLineDash([R * 0.5, R * 0.285]);
        g.beginPath();
        g.arc(0, 0, R * (2.1 - 1.1 * e), 0, 6.2832);
        g.stroke();
        g.restore();
      }
      if (a < 6.2) {
        g.save();
        g.lineWidth = 1.2;
        if (a < 3.75) {
          g.globalAlpha = 0.45;
          g.setLineDash([3, 6]);
          g.lineDashOffset = -now * 22;
          seg(0, Math.min(1, a / 0.6), 28);
        } else {
          g.globalAlpha = 0.3 * Math.min(1, (6.2 - a) / 0.4);
          seg(0, 1, 28);
        }
        g.restore();
      }
      if (a >= 2.9 && a < 3.75) {
        const u = ease((a - 2.9) / 0.85);
        g.save();
        g.shadowColor = al(0.45);
        g.shadowBlur = 10;
        for (let i = 0; i < 12; i++) {
          const u1 = u - (0.44 * i) / 12;
          const u0 = u - (0.44 * (i + 1)) / 12;
          if (u1 <= 0) break;
          const f = 1 - i / 12;
          g.globalAlpha = f * 0.16;
          g.lineWidth = 12 * f;
          seg(Math.max(0, u0), u1, 3);
          g.globalAlpha = f * 0.85;
          g.lineWidth = 4.5 * f + 1;
          seg(Math.max(0, u0), u1, 3);
        }
        g.restore();
        const q = B(u);
        const q2 = B(Math.min(1, u + 0.02));
        const dx = q2[0] - q[0];
        noteCard(
          q[0],
          q[1],
          Math.atan2(q2[1] - q[1], Math.abs(dx) || 1e-6) * (dx >= 0 ? 1 : -1) * 0.55,
          Math.min(1, (a - 2.9) / 0.15)
        );
      }
      if (a >= 3.75 && a < 4.4) {
        const k = (a - 3.75) / 0.65;
        const e = 1 - Math.pow(1 - k, 3);
        g.save();
        g.globalAlpha = 1 - k;
        g.lineWidth = 2;
        g.beginPath();
        g.arc(hx, hy, p.w * 0.2 + e * p.w * 0.3, 0, 6.2832);
        g.stroke();
        g.restore();
      }
      if (a >= 5.3 && a < 6) {
        const u = 1 - ease((a - 5.3) / 0.7);
        g.save();
        for (let i = 0; i < 8; i++) {
          const u0 = u + (0.22 * i) / 8;
          const u1 = u + (0.22 * (i + 1)) / 8;
          if (u0 >= 1) break;
          g.globalAlpha = (1 - i / 8) * 0.65;
          g.lineWidth = 2.8 * (1 - i / 10);
          seg(u0, Math.min(1, u1), 3);
        }
        const q = B(u);
        g.globalAlpha = 1;
        g.fillStyle = COL;
        g.beginPath();
        g.arc(q[0], q[1], 5, 0, 6.2832);
        g.fill();
        g.fillStyle = "#fdfbf7";
        g.beginPath();
        g.arc(q[0], q[1], 2, 0, 6.2832);
        g.fill();
        g.restore();
      }
    }

    function tick(now: number, dt: number, draw: boolean) {
      for (const p of P) {
        const tv = p.state === "walk" ? 1 : p.state === "locked" ? 0.45 : 0;
        p.v += (tv - p.v) * Math.min(1, dt * 5);
        p.x += p.dir * p.speed * p.v * dt;
        if ((p.x > 111 || p.x < -11) && p.state === "walk") place(p, false);
        const s = Math.sin(now * Math.PI * p.f + p.ph);
        p.bob = -Math.abs(s) * (1.2 + 2.0 * p.depth) * p.v;
        p.px = (p.x / 100) * W;
        if (draw) {
          p.pe.style.transform = `translate3d(${(p.px - p.w / 2).toFixed(1)}px,${(-p.h / 2 + p.bob).toFixed(1)}px,0) rotate(${(s * 0.6 * p.v).toFixed(2)}deg)`;
        }
      }

      if (now >= nextAt) start(now);
      if (draw) g.clearRect(0, 0, W, H);

      for (const s of S) {
        if (!s.p) continue;
        const a = now - s.t0;
        const p = s.p;
        const d = s.d;
        if (s.st < 1 && a >= 0.9) {
          s.st = 1;
          s.box.className = "tbox";
          s.box.innerHTML = `<span class="tg ${d.tc}">${d.tag}</span>${d.signal}`;
          pop(s.box, true);
        }
        if (s.st < 2 && a >= 1.8) {
          s.st = 2;
          comp = { d, t0: now, n: -1 };
          clab.textContent = d.lab;
          ctxt.textContent = "";
          pop(cbox, true);
        }
        if (s.st < 3 && a >= 2.9) {
          s.st = 3;
          if (comp && comp.d === d) {
            pop(cbox, false);
            comp = null;
          }
          bump(1.08);
          hit("p1");
        }
        if (s.st < 4 && a >= 3.75) {
          s.st = 4;
          p.state = "read";
          p.reached = true;
          p.img.style.filter = `drop-shadow(0 0 8px ${al(0.28)})`;
          hop(p);
        }
        if (s.st < 5 && a >= 4.45) {
          s.st = 5;
          flip(s);
          hit("p2");
        }
        if (s.st < 6 && a >= 6) {
          s.st = 6;
          bump(1.05);
          p.el.classList.add("done");
        }
        if (s.st < 7 && a >= 6.7) {
          s.st = 7;
          pop(s.box, false);
          p.state = "walk";
          p.el.style.zIndex = p.t | 0;
          p.img.style.transform = `scaleX(${p.dir})`;
          p.img.style.filter = fade(p);
        }
        if (a >= 7.1) {
          s.p = null;
          continue;
        }
        if (draw) {
          const [hx, hy] = head(p);
          s.hx = hx;
          s.ty = hy - p.h * 0.21 - 14;
          let lift = 0;
          for (const o of S) {
            if (o !== s && o.p && o.t0 < s.t0 && Math.abs(o.hx - hx) < 350 && Math.abs(o.ty - s.ty) < 46) {
              lift = -46;
            }
          }
          s.ly += (lift - s.ly) * Math.min(1, dt * 8);
          s.tip.style.transform = `translate(${hx.toFixed(1)}px,${(s.ty + s.ly).toFixed(1)}px)`;
          drawReach(s, a, now, hx, hy);
        }
      }

      if (comp) {
        const L = comp.d.line;
        const n = Math.ceil(Math.min(1, (now - comp.t0) / 0.8) * L.length);
        if (n !== comp.n) {
          comp.n = n;
          ctxt.textContent = L.slice(0, n);
        }
      }
    }

    let raf = 0;
    if (frozen) {
      let i = 0;
      for (; i < 1500; i++) {
        tick(i / 60, 1 / 60, false);
        if (
          i > 420 &&
          S.filter((s) => s.p).length > 1 &&
          S.some((s) => s.p && i / 60 - s.t0 > 3.32 && i / 60 - s.t0 < 3.4)
        ) {
          break;
        }
      }
      tick(i / 60, 0, true);
      $(".p1")?.classList.add("lit");
    } else {
      animate(
        root.querySelectorAll("h1 .w"),
        { opacity: [0, 1], y: [18, 0] },
        { duration: 0.65, ease: [0.2, 0.7, 0.2, 1], delay: stagger(0.05) }
      );
      animate(
        root.querySelectorAll(".kick,.lead,.ctas"),
        { opacity: [0, 1], y: [12, 0] },
        { duration: 0.6, ease: [0.2, 0.7, 0.2, 1], delay: stagger(0.08, { startDelay: 0.15 }) }
      );
      animate(btile, { scale: [0.8, 1], opacity: [0, 1] }, { duration: 0.45, ease: [0.2, 0.7, 0.2, 1], delay: 0.35 });
      animate(crowd, { opacity: [0, 1] }, { duration: 0.7 });

      let last = performance.now();
      let now = 0;
      const loop = (ms: number) => {
        const dt = Math.min(0.25, Math.max(0, (ms - last) / 1000));
        last = ms;
        now += dt;
        tick(now, dt, true);
        raf = requestAnimationFrame(loop);
      };
      loop(last);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      S.forEach((s) => s.tip.remove());
      crowd.innerHTML = "";
    };
  }, [data]);

  return (
    <section
      id="home"
      ref={ref}
      className={`rch ${showNav ? "has-nav" : ""} ${className}`}
    >
      <style>{CSS}</style>
      <div className="bg" aria-hidden="true">
        <div className="dome" />
      </div>

      {showNav && (
        <header className="nav">
          <div className="in">
            <a className="brand" href="#home">
              <GraduationCap className="w-5 h-5" strokeWidth={1.6} />
              <span>{brand}</span>
            </a>
            <nav className="links">
              <a href="#courses">Courses</a>
              <a href="#results">Results</a>
              <a href="#campus">Campus</a>
              <a href="#contact">Contact</a>
            </nav>
            <div className="acts">
              <a className="btn ghost" href="#about">About</a>
              <a className="btn pri" href="#contact">Book demo</a>
            </div>
          </div>
        </header>
      )}

      <div className="hero">
        <span className="kick">
          <span className="kick-dot" aria-hidden="true" />
          {kicker}
        </span>
        <h1>
          <span className="ph p1">
            <span className="w">{headlineStart}</span>{" "}
            <span className="w">{headlineHighlight}</span>
          </span>{" "}
          <span className="w">{headlineMiddle}</span>{" "}
          <span className="ph p2">
            <span className="w">{headlineEnd}</span>
          </span>
        </h1>
        <p className="lead">{lead}</p>
        <div className="ctas">
          {onPrimaryClick ? (
            <button type="button" onClick={onPrimaryClick} className="btn pri">
              <BookOpen className="w-4 h-4" strokeWidth={1.6} />
              {primaryLabel}
            </button>
          ) : (
            <a href={primaryHref} className="btn pri">
              <BookOpen className="w-4 h-4" strokeWidth={1.6} />
              {primaryLabel}
            </a>
          )}
          {onSecondaryClick ? (
            <button type="button" onClick={onSecondaryClick} className="btn">
              <Phone className="w-4 h-4" strokeWidth={1.6} />
              {secondaryLabel}
            </button>
          ) : (
            <a href={secondaryHref} className="btn">
              <Phone className="w-4 h-4" strokeWidth={1.6} />
              {secondaryLabel}
            </a>
          )}
        </div>
      </div>

      <div className="crowd" aria-hidden="true" />
      <canvas className="fx" aria-hidden="true" />
      <div className="stage" aria-hidden="true">
        <div className="beacon">
          <div className="btile">
            <GraduationCap className="w-6 h-6" strokeWidth={1.6} />
          </div>
        </div>
        <div className="compose">
          <div className="cen">
            <div className="cbox">
              <span className="lab" />
              <span className="txt" />
              <i className="caret" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ColdEmailCrowdHero;
