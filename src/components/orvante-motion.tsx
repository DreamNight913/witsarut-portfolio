"use client";

import { useEffect } from "react";

export function OrvanteMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".orvante");
    const statement = root?.querySelector<HTMLElement>(".orvante-statement-text");
    const panel = root?.querySelector<HTMLElement>(".orvante-panel");
    if (!root) return;
    const hero = root.querySelector<HTMLElement>(".orvante-photo");
    const saturation = hero?.classList.contains("orvante-photo-color") ? 0 : 1;
    const progressRule = root.querySelector<HTMLElement>(".orvante-scroll-bar");
    const words = Array.from(statement?.querySelectorAll<HTMLElement>(".orvante-word") ?? []);
    const nav = root.querySelector<HTMLElement>(".orvante-nav");
    const selected = nav?.querySelector<HTMLElement>("[aria-current]");
    const counters = Array.from(root.querySelectorAll<HTMLElement>("[data-count]"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;
    const recording = new URLSearchParams(window.location.search).get("rec") === "1";
    const ease = (x: number) => 1 - (1 - x) ** 3;
    const clamp = (x: number) => Math.min(1, Math.max(0, x));
    const elapsed = performance.now();
    let frame = 0;
    let panelStart: number | null = null;
    let pending = true;
    root.dataset.motion = "true";
    const moveNav = (target: HTMLElement | null | undefined) => {
      if (!nav || !target) return;
      nav.style.setProperty("--nav-x", target.offsetLeft + "px");
      nav.style.setProperty("--nav-w", target.offsetWidth + "px");
      nav.dataset.slider = "true";
    };
    const pointNav = (event: Event) => {
      const target = (event.target as HTMLElement).closest<HTMLElement>("a");
      if (target) moveNav(target);
    };
    const resetNav = () => moveNav(selected);
    nav?.addEventListener("pointerover", pointNav);
    nav?.addEventListener("focusin", pointNav);
    nav?.addEventListener("pointerleave", resetNav);
    nav?.addEventListener("focusout", resetNav);
    window.addEventListener("resize", resetNav);
    resetNav();
    void document.fonts.ready.then(resetNav);
    root.querySelectorAll<HTMLElement>("[data-enter]").forEach((el, index) => {
      const photo = el === hero;
      const nav = el.classList.contains("orvante-top");
      el.animate(
        [{ opacity: 0, translate: photo ? "0 40px" : nav ? "0 -14px" : "0 14px", ...(photo ? { filter: `grayscale(${saturation}) blur(12px)` } : {}) },
         { opacity: 1, translate: "0 0", ...(photo ? { filter: `grayscale(${saturation}) blur(0)` } : {}) }],
        { duration: photo ? 1300 : 700, delay: photo || nav ? 0 : index * 55, fill: "backwards", easing: "cubic-bezier(.2,.8,.2,1)" },
      );
    });
    root.querySelectorAll<HTMLElement>(".orvante-title-line > span").forEach((el, index) => {
      el.animate([{ translate: "0 115%" }, { translate: "0 0" }], { duration: 1000, delay: 110 * index, fill: "backwards", easing: "cubic-bezier(.2,.8,.2,1)" });
    });
    const draw = (now: number) => {
      const time = now - elapsed;
      const vh = window.innerHeight;
      if (statement) {
        const rect = statement.getBoundingClientRect();
        const progress = recording ? clamp((time - 1300) / 2900) : clamp((vh * .83 - rect.top) / (rect.height + vh * .34));
        const sweep = progress * (words.length + 3);
        words.forEach((word, index) => word.style.setProperty("--ink", String(clamp((sweep - index) / 3) * 100) + "%"));
      }
      if (hero) hero.style.setProperty("--drift", `${recording ? Math.min(55, time * .006) : Math.min(window.scrollY, hero.offsetHeight) * .12}px`);
      if (panel && panelStart === null && (recording ? time >= 3500 : panel.getBoundingClientRect().top < vh * .89)) {
        panelStart = now;
        panel.dataset.arrived = "true";
        if (recording) panel.querySelector(".orvante-card-detail")?.animate([{ translate: "0 0" }, { translate: "0 -6px" }, { translate: "0 0" }], { delay: 1800, duration: 600 });
      }
      for (const counter of counters) {
        const source = Number(counter.dataset.count);
        const age = counter.closest(".orvante-panel") ? (panelStart === null ? 0 : now - panelStart) : time;
        counter.textContent = String(Math.round(source * ease(clamp(age / 1400)))).padStart(2, "0");
      }
      if (progressRule) {
        const pageRange = root.scrollHeight - vh;
        progressRule.style.setProperty("--reading", clamp(window.scrollY / Math.max(1, pageRange)) * 100 + "%");
      }
      pending = recording ? time < 6500 : time < 1500 || (panelStart !== null && now - panelStart < 1500);
      if (pending) frame = requestAnimationFrame(draw);
    };
    const queue = () => {
      if (!pending) { pending = true; frame = requestAnimationFrame(draw); }
    };
    frame = requestAnimationFrame(draw);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      window.removeEventListener("resize", resetNav);
      nav?.removeEventListener("pointerover", pointNav);
      nav?.removeEventListener("focusin", pointNav);
      nav?.removeEventListener("pointerleave", resetNav);
      nav?.removeEventListener("focusout", resetNav);
    };
  }, []);
  return null;
}
