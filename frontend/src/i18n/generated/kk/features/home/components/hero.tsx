"use client";

import { personalTour } from "@/i18n/generated/kk/lib/whatsapp";
import { useEffect, useRef } from "react";

import { TextAnimate } from "@/components/ui/text-animate";


export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const progress = Math.min(1, Math.max(0, window.scrollY / Math.max(hero.offsetHeight, 1)));
      hero.style.setProperty("--home-scroll-progress", progress.toFixed(4));
      hero.classList.toggle("is-scrolled", window.scrollY > 24);
    };
    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const hero = heroRef.current;
    const video = videoRef.current;
    if (!hero || !video) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let heroVisible = true;
    let disposed = false;
    let playPending = false;
    let recoveryAttempts = 0;
    let previousTime = video.currentTime;
    let lastProgress = performance.now();
    const shouldPlay = () => !document.hidden && heroVisible && !reducedMotion.matches;
    const updatePlayback = () => {
      if (!shouldPlay()) {
        video.pause();
        lastProgress = performance.now();
        return;
      }
      if (playPending || !video.paused) return;
      // Set the property as well as the attribute before requesting autoplay.
      video.muted = true;
      playPending = true;
      void video.play().catch(() => {
        // A later canplay, user gesture or watchdog tick will retry playback.
      }).finally(() => {
        if (!disposed) playPending = false;
      });
    };
    const recover = () => {
      if (!shouldPlay() || recoveryAttempts >= 2) return;
      recoveryAttempts += 1;
      lastProgress = performance.now();
      playPending = false;
      if (video.error || recoveryAttempts === 2) video.src = "/assets/videos/hero.mp4";
      video.load();
      updatePlayback();
    };
    const onPageShow = () => {
      lastProgress = performance.now();
      updatePlayback();
    };
    const observer = new IntersectionObserver(([entry]) => {
      heroVisible = entry.isIntersecting;
      updatePlayback();
    }, { rootMargin: "80px 0px", threshold: 0.01 });

    observer.observe(hero);
    video.addEventListener("canplay", updatePlayback);
    video.addEventListener("error", recover);
    window.addEventListener("pageshow", onPageShow);
    window.addEventListener("online", recover);
    document.addEventListener("pointerdown", updatePlayback, { passive: true });
    document.addEventListener("keydown", updatePlayback);
    document.addEventListener("visibilitychange", updatePlayback);
    reducedMotion.addEventListener("change", updatePlayback);
    const watchdog = window.setInterval(() => {
      if (!shouldPlay()) {
        lastProgress = performance.now();
        return;
      }
      if (video.currentTime !== previousTime) {
        previousTime = video.currentTime;
        lastProgress = performance.now();
      } else if (performance.now() - lastProgress > 10_000) {
        recover();
      }
      updatePlayback();
    }, 2_000);
    updatePlayback();
    return () => {
      disposed = true;
      window.clearInterval(watchdog);
      observer.disconnect();
      video.removeEventListener("canplay", updatePlayback);
      video.removeEventListener("error", recover);
      window.removeEventListener("pageshow", onPageShow);
      window.removeEventListener("online", recover);
      document.removeEventListener("pointerdown", updatePlayback);
      document.removeEventListener("keydown", updatePlayback);
      document.removeEventListener("visibilitychange", updatePlayback);
      reducedMotion.removeEventListener("change", updatePlayback);
    };
  }, []);

  return (
    <section className="hero home-hero" ref={heroRef}>
      <video ref={videoRef} className="hero-video" autoPlay muted loop playsInline preload="auto" poster="/assets/images/countries/maldives/why/maldives-why-island-resort.webp" disablePictureInPicture aria-hidden="true">
        <source src="/assets/videos/hero.webm" type="video/webm" />
        <source src="/assets/videos/hero.mp4" type="video/mp4" />
      </video>
      <div className="home-header-space" aria-hidden="true" />
      <div className="home-hero__main">
        <div className="hero-content">
          <p className="eyebrow">{"Саяхатты жеке таңдау"}</p>
          <h1 aria-label={"Есте сақталатын саяхаттар."}>
            <em><TextAnimate as="span" by="word" animation="blurInUp" delay={0.08} duration={0.46} once startOnView={false} className="hero-title-animated">{"Есте"}</TextAnimate></em>
            <span><TextAnimate as="span" by="word" animation="blurInUp" delay={0.24} duration={0.52} once startOnView={false} className="hero-title-animated">{"сақталатын"}</TextAnimate></span>
            <strong><TextAnimate as="span" by="word" animation="blurInUp" delay={0.44} duration={0.46} once startOnView={false} className="hero-title-animated">{"саяхаттар."}</TextAnimate></strong>
          </h1>
          <p className="hero-text">{"Өмір салтыңызға сай демалыс таңдаймыз: премиум курорттар мен виллалардан бастап отбасылық саяхаттар мен жеке маршруттарға дейін."}</p>
          <div className="hero-actions">
            <a href={personalTour} target="_blank" rel="noopener noreferrer" className="button button-outline">
              <span className="text-sm tracking-wide uppercase dark:font-light">{"Ұсыныстар алу"}</span>
            </a>
          </div>
        </div>
      </div>
      <div className="home-hero__footer">
        <a className="home-hero__continue" href="#formats"><span>{"Бағыттар"}</span><i aria-hidden="true">↓</i></a>
      </div>
    </section>
  );
}
