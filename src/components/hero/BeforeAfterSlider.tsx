"use client";

import { useCallback, useRef, useState } from "react";

type Props = {
  before: React.ReactNode;
  after: React.ReactNode;
  label: string;
  beforeLabel: string;
  afterLabel: string;
  hint: string;
  rtl: boolean;
};

const clamp = (v: number) => Math.min(100, Math.max(0, v));

/**
 * Two stacked panels with a draggable divider. `pos` is how much of the BEFORE panel
 * shows, measured from the inline-start edge (left in LTR, right in RTL).
 * Works with mouse, touch and pen (pointer events) and with the keyboard
 * (arrows, Page Up/Down, Home/End). No animation, so nothing to reduce.
 */
export default function BeforeAfterSlider({ before, after, label, beforeLabel, afterLabel, hint, rtl }: Props) {
  const [pos, setPos] = useState(50);
  const frame = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const fromPointer = useCallback(
    (clientX: number) => {
      const r = frame.current?.getBoundingClientRect();
      if (!r) return;
      const x = rtl ? r.right - clientX : clientX - r.left;
      setPos(clamp((x / r.width) * 100));
    },
    [rtl],
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    // Arrow keys move the handle the way the arrow points, in both directions.
    const towardEnd = rtl ? -1 : 1;
    const step = e.shiftKey ? 10 : 2;
    const moves: Record<string, () => number> = {
      ArrowRight: () => pos + step * towardEnd,
      ArrowLeft: () => pos - step * towardEnd,
      ArrowUp: () => pos + step,
      ArrowDown: () => pos - step,
      PageUp: () => pos + 10,
      PageDown: () => pos - 10,
      Home: () => 0,
      End: () => 100,
    };
    const move = moves[e.key];
    if (!move) return;
    e.preventDefault();
    setPos(clamp(move()));
  };

  const rounded = Math.round(pos);
  // Clip the BEFORE panel to the start side of the divider.
  const clip = rtl ? `inset(0 0 0 ${100 - pos}%)` : `inset(0 ${100 - pos}% 0 0)`;

  return (
    <figure className="m-0">
      <div
        ref={frame}
        className="@container relative aspect-[4/3] w-full touch-pan-y select-none overflow-hidden rounded-xl border border-line bg-white"
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          dragging.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          fromPointer(e.clientX);
        }}
        onPointerMove={(e) => dragging.current && fromPointer(e.clientX)}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
      >
        <div aria-hidden className="absolute inset-0 text-[2.6cqw]">
          {after}
        </div>
        <div aria-hidden className="absolute inset-0 text-[2.6cqw]" style={{ clipPath: clip }}>
          {before}
        </div>

        {/* Corner labels */}
        <span aria-hidden className="absolute top-3 start-3 rounded bg-ink px-2 py-0.5 text-xs text-paper">
          {beforeLabel}
        </span>
        <span aria-hidden className="absolute top-3 end-3 rounded bg-accent px-2 py-0.5 text-xs text-paper">
          {afterLabel}
        </span>

        {/* Divider + handle */}
        <div className="absolute inset-y-0 w-0" style={{ insetInlineStart: `${pos}%` }}>
          <span aria-hidden className="absolute inset-y-0 -ms-px w-0.5 bg-accent" />
          <button
            type="button"
            role="slider"
            aria-label={label}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={rounded}
            aria-valuetext={`${beforeLabel} ${rounded}% · ${afterLabel} ${100 - rounded}%`}
            aria-orientation="horizontal"
            onKeyDown={onKeyDown}
            className="absolute top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize place-items-center rounded-full border-2 border-accent bg-paper text-accent shadow-sm transition-colors hover:bg-accent hover:text-paper rtl:translate-x-1/2"
          >
            <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-sm text-ink-3">{hint}</figcaption>
    </figure>
  );
}
