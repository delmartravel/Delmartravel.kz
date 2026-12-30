"use client";

import { HotelPreview } from "./hotel-preview";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { destinations, internationalHotels, type HotelCard } from "./hotel-collections";

export function HotelCollection({ turkey, kk, standalone }: { turkey: HotelCard[]; kk: boolean; standalone: boolean }) {
  const language = kk ? 1 : 0;
  const [selected, setSelected] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const destination = destinations[selected];
  const Heading = standalone ? "h1" : "h2";
  const hotels: HotelCard[] = selected === 0 ? turkey : internationalHotels
    .filter(hotel => hotel.destination.id === destination.id)
    .map(hotel => ({ ...hotel, location: hotel.location[language], highlight: hotel.highlight[language] }));

  useEffect(() => {
    function restore() {
      const country = new URLSearchParams(location.search).get("hotels");
      setSelected(Math.max(0, destinations.findIndex(item => item.id === country)));
    }
    restore();
    window.addEventListener("popstate", restore);
    window.addEventListener("pageshow", restore);
    return () => {
      window.removeEventListener("popstate", restore);
      window.removeEventListener("pageshow", restore);
    };
  }, []);

  function select(index: number) {
    const next = (index + destinations.length) % destinations.length;
    const url = new URL(location.href);
    if (next === 0) url.searchParams.delete("hotels");
    else url.searchParams.set("hotels", destinations[next].id);
    window.history.replaceState(window.history.state, "", url);
    setSelected(next);
  }

  return (
    <section id="featured" className="featured-banners" aria-labelledby="featured-offers-title">
      <div className="featured-banners__inner">
        <div className="hotel-countries" role="group" aria-label={kk ? "Елдер" : "Страны"}>
          {destinations.map((item, index) => (
            <button type="button" key={item.id} aria-pressed={selected === index} onClick={() => select(index)}>
              {item.name[language]}
            </button>
          ))}
        </div>
        <Heading id="featured-offers-title" aria-live="polite">{destination.heading[language]}</Heading>
        <div className="hotel-collection">
          <button type="button" className="hotel-arrow hotel-arrow--previous" aria-label={kk ? "Алдыңғы ел" : "Предыдущая страна"} onClick={() => select(selected - 1)}>
            <ArrowLeft aria-hidden />
          </button>
          <div id="hotel-results" className="excursion-grid" role="region" aria-labelledby="featured-offers-title"
            onTouchStart={event => {
              const touch = event.touches[0];
              start.current = { x: touch.clientX, y: touch.clientY };
            }}
            onTouchEnd={event => {
              const touch = event.changedTouches[0];
              if (!start.current) return;
              const dx = touch.clientX - start.current.x;
              const dy = touch.clientY - start.current.y;
              start.current = null;
              if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) select(selected + (dx < 0 ? 1 : -1));
            }}>
            {hotels.map(hotel => <HotelPreview key={hotel.slug} hotel={hotel} kk={kk} />)}
          </div>
          <button type="button" className="hotel-arrow hotel-arrow--next" aria-label={kk ? "Келесі ел" : "Следующая страна"} onClick={() => select(selected + 1)}>
            <ArrowRight aria-hidden />
          </button>
          <div className="hotel-dots">
            {destinations.map((item, index) => (
              <button type="button" key={item.id} aria-label={item.name[language]} aria-pressed={selected === index} onClick={() => select(index)} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
