"use client";

import React from "react";
import styles from "./flip-cover-button.module.css";
import SoftPillButton from "./soft-pill-button";

interface FlipCoverButtonProps {
  href?: string;
  label?: string;
  revealLabel?: string;
  className?: string;
}

export function FlipCoverButton({
  href = "/Aviroop-Pal-Resume.pdf",
  label = "View Resume",
  revealLabel = "Resume PDF",
  className = "",
}: FlipCoverButtonProps) {
  const docIcon = (
    <svg
      viewBox="0 0 24 24"
      className="w-3.5 h-3.5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  );

  return (
    <section className={`${styles.section} ${className}`}>
      <SoftPillButton
        as="div"
        variant="primary"
        className="px-3 py-1.5 !text-[12px] opacity-0 pointer-events-none aria-hidden"
      >
        <div className="flex items-center gap-1.5">
          {docIcon}
          <span className="whitespace-nowrap">{label}</span>
        </div>
      </SoftPillButton>

      <div className={styles.button}>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full h-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 bg-zinc-900 hover:bg-black dark:bg-white dark:hover:bg-zinc-100 text-white dark:text-zinc-900 rounded-[4px] text-[12px] font-semibold tracking-wide whitespace-nowrap shadow-sm border border-white/10 dark:border-black/10 transition-colors"
        >
          {docIcon}
          <span>{revealLabel}</span>
        </a>
      </div>

      <div className={styles.cover} aria-hidden="true">
        <div className={styles.innie}>
          <div className="flex items-center gap-1.5 text-[12px] font-semibold text-white whitespace-nowrap">
            {docIcon}
            <span>{revealLabel}</span>
          </div>
        </div>
        <div className={styles.spine} />
        <div className={styles.outie}>
          <SoftPillButton
            as="div"
            variant="primary"
            className="w-full h-full flex items-center justify-center px-3 py-1.5 !text-[12px] whitespace-nowrap pointer-events-none"
          >
            <div className="flex items-center justify-center gap-1.5 whitespace-nowrap">
              {docIcon}
              <span className="whitespace-nowrap">{label}</span>
            </div>
          </SoftPillButton>
        </div>
      </div>

      <div className={styles.shadow} aria-hidden="true" />
    </section>
  );
}

export default FlipCoverButton;
