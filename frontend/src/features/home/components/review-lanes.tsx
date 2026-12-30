"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function ReviewLanes({ children, pause, resume }: { children: ReactNode; pause: string; resume: string }) {
  const root = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);

  useEffect(() => {
    if (!root.current) return;
    const container = root.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const lanes = Array.from(container.querySelectorAll<HTMLElement>(".reviews-marquee"));
    const animations: Animation[] = [];

    function layout() {
      animations.splice(0).forEach(animation => animation.cancel());
      if (reduced.matches) return;
      for (const lane of lanes) {
        const track = lane.firstElementChild as HTMLElement;
        const gap = parseFloat(getComputedStyle(track).columnGap);
        const length = track.offsetWidth + gap;
        if (length <= lane.clientWidth) continue;
        const duration = parseFloat(getComputedStyle(lane).getPropertyValue("--duration")) * 1000;
        for (const card of Array.from(track.children) as HTMLElement[]) {
          const wrap = (card.offsetLeft + card.offsetWidth) / length;
          const animation = card.animate([
            { transform: "translateX(0)", offset: 0 },
            { transform: `translateX(${-wrap * length}px)`, offset: wrap },
            { transform: `translateX(${(1 - wrap) * length}px)`, offset: wrap },
            { transform: "translateX(0)", offset: 1 },
          ], { duration, iterations: Infinity, direction: lane.classList.contains("reviews-marquee--reverse") ? "reverse" : "normal" });
          animations.push(animation);
        }
      }
      update();
    }

    const update = () => {
      for (const animation of animations) {
        if (pausedRef.current || container.querySelector(".reviews-marquee:hover, .reviews-marquee:focus-within")) animation.pause();
        else animation.play();
      }
    };

    function reveal(event: FocusEvent) {
      update();
      const card = (event.target as HTMLElement).closest<HTMLElement>(".travel-review-card");
      const lane = card?.closest<HTMLElement>(".reviews-marquee");
      if (!card || !lane) return;
      const bounds = lane.getBoundingClientRect();
      const rect = card.getBoundingClientRect();
      if (rect.left < bounds.left || rect.right > bounds.right) {
        const track = lane.firstElementChild as HTMLElement;
        const length = track.offsetWidth + parseFloat(getComputedStyle(track).columnGap);
        const phase = (card.offsetLeft - (lane.clientWidth - card.offsetWidth) / 2 + length) % length / length;
        for (const animation of lane.getAnimations({ subtree: true })) {
          const timing = animation.effect?.getTiming();
          if (typeof timing?.duration === "number") animation.currentTime = timing.duration * (timing.direction === "reverse" ? 1 - phase : phase);
        }
      }
    }

    const observer = new ResizeObserver(layout);
    lanes.forEach(lane => observer.observe(lane));
    reduced.addEventListener("change", layout);
    container.addEventListener("pointerover", update);
    const onLeave = () => queueMicrotask(update);
    container.addEventListener("pointerout", onLeave);
    container.addEventListener("focusin", reveal);
    container.addEventListener("focusout", onLeave);
    return () => {
      observer.disconnect();
      animations.forEach(animation => animation.cancel());
      reduced.removeEventListener("change", layout);
      container.removeEventListener("pointerover", update);
      container.removeEventListener("pointerout", onLeave);
      container.removeEventListener("focusin", reveal);
      container.removeEventListener("focusout", onLeave);
    };
  }, []);

  function toggle() {
    pausedRef.current = !paused;
    setPaused(!paused);
    for (const animation of root.current?.getAnimations({ subtree: true }) ?? []) {
      if (paused) animation.play();
      else animation.pause();
    }
  }

  return (
    <div ref={root} className="reviews-marquee-section__lanes">
      <button className="reviews-toggle" type="button" onClick={toggle}>
        {paused ? resume : pause}
      </button>
      {children}
    </div>
  );
}
