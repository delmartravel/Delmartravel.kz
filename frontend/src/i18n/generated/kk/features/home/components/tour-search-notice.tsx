"use client";

import { useId, useRef } from "react";
import "@/features/home/components/tour-search-notice.css";

export function TourSearchNotice({ mobile = false, label = "Тур іздеу" }: { mobile?: boolean; label?: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const enabled = false;
  if (!enabled) return null;

  return (
    <>
      <button
        type="button"
        className={mobile ? "tour-search-notice-trigger--mobile" : "company-menu__toggle"}
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
      >
        {label}
      </button>
      <dialog
        ref={dialogRef}
        className="tour-search-notice"
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
      >
        <div className="tour-search-notice__content">
          <h2 id={titleId}>{"Әзірленуде"}</h2>
          <form method="dialog"><button type="submit" aria-label={"Терезені жабу"}>×</button></form>
        </div>
      </dialog>
    </>
  );
}
