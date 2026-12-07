"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

/**
 * First-visit intro: three "agent" cursors build the hero in front of the
 * visitor. The layout script in app/layout.tsx adds `intro` to <html> before
 * first paint, which turns every `[data-build]` element into a dashed
 * wireframe (see globals.css). This component then marks each one
 * `data-built` as an agent finishes it.
 *
 * It runs once per browser session, never with prefers-reduced-motion, and
 * any scroll, key press or the Skip button ends it at once.
 */

type AgentName = "layout" | "copy" | "assets";

const AGENTS: Record<AgentName, { color: string; start: [number, number] }> = {
  layout: { color: "#0fb5ad", start: [1.05, 0.05] },
  copy: { color: "#e8a33a", start: [-0.05, 0.55] },
  assets: { color: "#3fae6a", start: [1.05, 0.95] },
};

type LogLine = { id: number; agent: AgentName | "system"; text: string };

class Aborted extends Error {}

// The intro runs while <html> has the "intro" class, so read it as an
// external store: false on the server, live on the client.
function subscribeToIntro(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}
const getIntro = () => document.documentElement.classList.contains("intro");
const getServerIntro = () => false;

export function BuildIntro() {
  const active = useSyncExternalStore(subscribeToIntro, getIntro, getServerIntro);
  const [lines, setLines] = useState<LogLine[]>([]);
  const [done, setDone] = useState(false);
  const cursorRefs = useRef<Record<AgentName, HTMLDivElement | null>>({
    layout: null,
    copy: null,
    assets: null,
  });
  const skipRef = useRef<() => void>(() => {});

  useEffect(() => {
    if (!active) return;

    const root = document.documentElement;
    const win = window as Window & { __introFailsafe?: number };
    if (win.__introFailsafe) clearTimeout(win.__introFailsafe);

    let aborted = false;
    let finished = false;
    const animations: Animation[] = [];
    const timers = new Set<number>();
    const startedAt = performance.now();
    let lineId = 0;

    const q = <T extends Element = HTMLElement>(selector: string) =>
      document.querySelector<T & HTMLElement>(selector);
    const all = (selector: string) =>
      Array.from(document.querySelectorAll<HTMLElement>(selector));

    // Reset, in case React mounted this effect twice (Strict Mode).
    all("[data-build]").forEach((el) => {
      el.removeAttribute("data-built");
      el.style.transform = "";
      el.style.clipPath = "";
    });
    all("[data-ch]").forEach((el) => el.classList.remove("on"));

    const log = (agent: LogLine["agent"], text: string) =>
      setLines((prev) => [...prev.slice(-5), { id: lineId++, agent, text }]);

    const sleep = (ms: number) =>
      new Promise<void>((resolve, reject) => {
        if (aborted) return reject(new Aborted());
        const id = window.setTimeout(() => {
          timers.delete(id);
          if (aborted) reject(new Aborted());
          else resolve();
        }, ms);
        timers.add(id);
      });

    const play = async (anim: Animation) => {
      animations.push(anim);
      try {
        await anim.finished;
      } catch {
        throw new Aborted();
      }
      if (aborted) throw new Aborted();
    };

    // Cursor state, in viewport pixels.
    const pos: Record<AgentName, [number, number]> = {
      layout: [0, 0],
      copy: [0, 0],
      assets: [0, 0],
    };
    const place = (agent: AgentName, x: number, y: number) => {
      pos[agent] = [x, y];
      const el = cursorRefs.current[agent];
      if (el) el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    const move = async (agent: AgentName, x: number, y: number, ms?: number) => {
      const el = cursorRefs.current[agent];
      if (!el) return;
      const [fx, fy] = pos[agent];
      const distance = Math.hypot(x - fx, y - fy);
      const duration = ms ?? Math.min(900, 280 + distance * 0.55);
      pos[agent] = [x, y];
      await play(
        el.animate(
          [
            { transform: `translate3d(${fx}px, ${fy}px, 0)` },
            { transform: `translate3d(${x}px, ${y}px, 0)` },
          ],
          { duration, easing: "cubic-bezier(0.6, 0, 0.2, 1)", fill: "forwards" },
        ),
      );
    };
    const click = async (agent: AgentName) => {
      const el = cursorRefs.current[agent]?.firstElementChild as HTMLElement | null;
      if (!el) return;
      await play(
        el.animate(
          [
            { transform: "scale(1)" },
            { transform: "scale(0.78)" },
            { transform: "scale(1)" },
          ],
          { duration: 220, easing: "ease-out" },
        ),
      );
    };
    const build = (el: HTMLElement | null, pop = true) => {
      if (!el) return;
      el.setAttribute("data-built", "");
      if (pop) {
        el.classList.remove("build-pop");
        void el.offsetWidth;
        el.classList.add("build-pop");
      }
    };
    const rect = (el: HTMLElement | null) =>
      el?.getBoundingClientRect() ?? new DOMRect(innerWidth / 2, innerHeight / 2, 0, 0);

    // ---------------------------------------------------------------- agents

    const layoutAgent = async () => {
      const nav = q("[data-build='nav']");
      const r = rect(nav);
      await move("layout", r.left + r.width * 0.5, r.top + r.height * 0.55);
      log("layout", "scaffolding <nav>");
      await click("layout");
      build(nav);
      await sleep(1500);
      const actions = q("[data-build='actions']");
      const a = rect(actions);
      await move("layout", a.left + 70, a.top + a.height * 0.6);
      log("layout", "wiring buttons → #work, GitHub, LinkedIn");
      await click("layout");
      build(actions);
      await move("layout", a.left + 230, a.top + a.height + 40, 500);
    };

    const copyAgent = async () => {
      log("copy", "writing <h1>");

      const title = q("[data-build='title']");
      const chars = all("[data-build='title'] [data-ch]");
      const t = rect(chars[0] ?? title);
      await move("copy", t.left, t.top + t.height * 0.7, 380);
      build(title, false);
      for (const ch of chars) {
        ch.classList.add("on");
        const c = ch.getBoundingClientRect();
        place("copy", c.right + 4, c.top + c.height * 0.7);
        await sleep(ch.textContent === " " ? 90 : 48 + Math.random() * 45);
      }

      await sleep(120);
      const intro = q("[data-build='intro']");
      const p = rect(intro);
      log("copy", "writing intro paragraph");
      await move("copy", p.left, p.top + 12, 360);
      build(intro, false);
      if (intro) {
        const wipe = intro.animate(
          [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)" }],
          { duration: 650, easing: "cubic-bezier(0.4, 0, 0.2, 1)" },
        );
        animations.push(wipe);
        await move("copy", p.right - 20, p.bottom - 8, 650);
      }
    };

    const assetsAgent = async () => {
      await sleep(350);
      for (const [key, label, dx, dy, tilt] of [
        ["shot-a", "placing Mission Control screenshot", 160, -50, 4],
        ["shot-b", "placing Strata screenshot", -120, 90, -5],
      ] as const) {
        const shot = q(`[data-build='${key}']`);
        if (!shot) continue;
        const r = rect(shot);
        const grabX = r.left + Math.min(90, r.width * 0.25);
        const grabY = r.top + 34;
        await move("assets", grabX + dx, grabY + dy);
        log("assets", label);
        await click("assets");
        build(shot, false);
        const offset = `translate3d(${dx}px, ${dy}px, 0) rotate(${tilt}deg) scale(0.94)`;
        const drag = shot.animate([{ transform: offset }, { transform: "none" }], {
          duration: 720,
          easing: "cubic-bezier(0.5, 0, 0.15, 1)",
        });
        animations.push(drag);
        await move("assets", grabX, grabY, 720);
        await sleep(120);
      }
      await move("assets", innerWidth * 0.86, innerHeight * 0.88, 600);
    };

    // ------------------------------------------------------------- lifecycle

    const finish = (skipped: boolean) => {
      if (finished) return;
      finished = true;
      aborted = true;
      timers.forEach(clearTimeout);
      animations.forEach((anim) => anim.cancel());
      all("[data-build]").forEach((el) => el.setAttribute("data-built", ""));
      all("[data-ch]").forEach((el) => el.classList.add("on"));
      try {
        sessionStorage.setItem("intro-seen", "1");
      } catch {}
      removeListeners();
      if (skipped) {
        root.classList.remove("intro");
        return;
      }
      const seconds = ((performance.now() - startedAt) / 1000).toFixed(1);
      log("system", `✓ built in ${seconds}s by 3 agents`);
      window.setTimeout(() => setDone(true), 1100);
      window.setTimeout(() => {
        root.classList.remove("intro");
      }, 1500);
    };

    const skip = () => finish(true);
    skipRef.current = skip;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Tab") return;
      skip();
    };
    const listeners: [string, EventListener][] = [
      ["wheel", skip],
      ["touchmove", skip],
      ["keydown", onKey as EventListener],
    ];
    listeners.forEach(([type, fn]) =>
      window.addEventListener(type, fn, { passive: true }),
    );
    function removeListeners() {
      listeners.forEach(([type, fn]) => window.removeEventListener(type, fn));
    }

    // A reload can restore a scroll position below the hero. Don't build
    // something the visitor can't see.
    if (window.scrollY > 40) {
      skip();
      return;
    }

    // Start everyone just off screen.
    (Object.keys(AGENTS) as AgentName[]).forEach((agent) => {
      const [sx, sy] = AGENTS[agent].start;
      place(agent, sx * innerWidth, sy * innerHeight);
    });
    log("system", "3 agents building Rihaan's portfolio…");

    Promise.all([layoutAgent(), copyAgent(), assetsAgent()])
      .then(() => sleep(250))
      .then(() => finish(false))
      .catch((error) => {
        if (!(error instanceof Aborted)) finish(true);
      });

    return () => {
      // Unmount without finishing (Strict Mode re-runs the effect).
      if (finished) return;
      aborted = true;
      timers.forEach(clearTimeout);
      animations.forEach((anim) => anim.cancel());
      removeListeners();
      setLines([]);
    };
  }, [active]);

  if (!active) return null;

  return (
    <>
      <div className="agent-layer" aria-hidden="true">
        {(Object.keys(AGENTS) as AgentName[]).map((agent) => (
          <div
            key={agent}
            ref={(el) => {
              cursorRefs.current[agent] = el;
            }}
            className="agent-cursor"
            style={{ opacity: done ? 0 : 1, transition: "opacity 0.4s ease" }}
          >
            <svg width="26" height="28" viewBox="0 0 22 24" fill="none">
              <path
                d="M3.5 2.5v17.2l4.6-4.4 3 6.8 3.3-1.4-2.9-6.7h6.4L3.5 2.5Z"
                fill={AGENTS[agent].color}
                stroke="var(--foreground)"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
            <span style={{ background: AGENTS[agent].color }}>
              <svg width="11" height="11" viewBox="0 0 12 12" aria-hidden="true">
                <path
                  d="M6 0c.4 2.9 1.9 4.6 5 5-3.1.4-4.6 2.1-5 7-.4-4.9-1.9-6.6-5-7 3.1-.4 4.6-2.1 5-5Z"
                  fill="currentColor"
                />
              </svg>
              {agent}
            </span>
          </div>
        ))}
      </div>

      <div className="agent-log" data-done={done ? "" : undefined}>
        <div className="flex items-center justify-between border-b px-3.5 py-2">
          <span className="text-muted">build log</span>
          <button
            type="button"
            onClick={() => skipRef.current()}
            className="text-foreground hover:text-cyan rounded px-1.5 transition-colors"
          >
            Skip intro
          </button>
        </div>
        <ol className="space-y-0.5 px-3.5 py-2.5" aria-hidden="true">
          {lines.map((line) => (
            <li key={line.id} className="truncate">
              <span
                style={{
                  color:
                    line.agent === "system" ? "var(--muted)" : AGENTS[line.agent].color,
                }}
              >
                {line.agent === "system" ? "›" : `${line.agent}:`}
              </span>{" "}
              <span
                className={line.agent === "system" ? "text-foreground" : "text-muted"}
              >
                {line.text}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
