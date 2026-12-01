import type { ProjectKey } from "@/constants/projects";

/* Small decorative before/after illustrations for case studies without screenshots.
   Sizes are in `em`; the frame sets font-size in container units so each scales as one. */

const bar = "block h-[0.45em] rounded-full";

function Frame({ children, tone }: { children: React.ReactNode; tone: "before" | "after" }) {
  return (
    <div
      className={`relative h-full overflow-hidden rounded-[0.6em] border p-[1em] ${
        tone === "before" ? "border-line bg-paper-2" : "border-accent/25 bg-white"
      }`}
    >
      {children}
    </div>
  );
}

function AccountingBefore() {
  return (
    <Frame tone="before">
      {/* Ledger page with crossed-out lines */}
      <div className="absolute inset-x-[10%] top-[12%] bottom-[18%] -rotate-2 border border-[#d8d1c3] bg-[#fffdf7] p-[0.8em]">
        {[70, 55, 80, 40, 65, 50].map((w, i) => (
          <div key={i} className="relative mb-[0.9em] border-b border-[#e8e2d6] pb-[0.3em]">
            <span className={`${bar} bg-[#c9c3b8]`} style={{ width: `${w}%` }} />
            {i % 2 === 1 && <span className="absolute inset-x-0 top-[0.2em] h-[0.12em] -rotate-3 bg-danger/70" />}
          </div>
        ))}
      </div>
      {/* Loose receipts */}
      <div className="absolute bottom-[8%] end-[8%] h-[38%] w-[26%] rotate-6 border border-[#d8d1c3] bg-white p-[0.5em]">
        <span className={`${bar} w-full bg-[#ddd7cc]`} />
        <span className={`${bar} mt-[0.5em] w-2/3 bg-[#ddd7cc]`} />
        <span className="mt-[0.6em] block text-center text-[0.9em] font-bold text-danger">?</span>
      </div>
    </Frame>
  );
}

function AccountingAfter() {
  return (
    <Frame tone="after">
      <div className="grid grid-cols-2 gap-[0.6em]">
        <div className="rounded-[0.4em] bg-accent-soft p-[0.6em]">
          <span className={`${bar} w-1/2 bg-accent/40`} />
          <span className="mt-[0.4em] block h-[0.9em] w-3/4 rounded-[0.2em] bg-accent" />
        </div>
        <div className="rounded-[0.4em] border border-line p-[0.6em]">
          <span className={`${bar} w-1/2 bg-line`} />
          <span className="mt-[0.4em] block h-[0.9em] w-2/3 rounded-[0.2em] bg-ink/70" />
        </div>
      </div>
      <div className="mt-[0.7em] rounded-[0.4em] border border-line">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex items-center justify-between border-b border-line px-[0.6em] py-[0.55em] last:border-b-0">
            <span className={`${bar} bg-line`} style={{ width: `${40 + i * 8}%` }} />
            <span className={`h-[0.9em] w-[2.6em] rounded-full ${i === 2 ? "border border-accent/50" : "bg-accent"}`} />
          </div>
        ))}
      </div>
    </Frame>
  );
}

function EstateBefore() {
  return (
    <Frame tone="before">
      <div className="h-full border border-[#d8d1c3] bg-white p-[0.7em]">
        {/* Dense, tiny text */}
        {[95, 88, 92, 80, 90].map((w, i) => (
          <span key={i} className="mb-[0.35em] block h-[0.25em] rounded-full bg-[#d4cec3]" style={{ width: `${w}%` }} />
        ))}
        {/* PDF brochures */}
        <div className="mt-[0.7em] flex gap-[0.5em]">
          {[0, 1, 2].map((i) => (
            <span key={i} dir="ltr" className="grid h-[3.4em] w-[2.7em] place-items-center border border-[#d8d1c3] bg-paper-2 text-[0.75em] font-bold text-danger">
              PDF
            </span>
          ))}
        </div>
        {/* Endless loading */}
        <div className="mt-[0.9em] flex items-center gap-[0.5em]">
          <span className="h-[1.4em] w-[1.4em] rounded-full border-[0.2em] border-[#d4cec3] border-t-ink-3" />
          <span className={`${bar} w-1/3 bg-[#d4cec3]`} />
        </div>
      </div>
    </Frame>
  );
}

function EstateAfter() {
  return (
    <Frame tone="after">
      <div className="flex gap-[0.4em]">
        {["m²", "$", "3BR"].map((c) => (
          <span key={c} dir="ltr" className="rounded-full border border-accent/40 px-[0.6em] text-[0.75em] text-accent">
            {c}
          </span>
        ))}
      </div>
      <div className="mt-[0.7em] grid grid-cols-2 gap-[0.6em]">
        {[0, 1].map((i) => (
          <div key={i} className="overflow-hidden rounded-[0.4em] border border-line">
            <div className={`h-[3.6em] ${i === 0 ? "bg-accent/80" : "bg-accent/30"}`} />
            <div className="p-[0.5em]">
              <span className={`${bar} w-3/4 bg-ink/60`} />
              <span className={`${bar} mt-[0.35em] w-1/2 bg-line`} />
            </div>
          </div>
        ))}
      </div>
      <span className="mt-[0.7em] flex h-[1.8em] items-center justify-center rounded-[0.4em] bg-accent">
        <span className={`${bar} w-1/3 bg-paper/80`} />
      </span>
    </Frame>
  );
}

function DoctorAfter() {
  return (
    <Frame tone="after">
      <div className="grid grid-cols-7 gap-[0.35em]">
        {Array.from({ length: 28 }, (_, i) => (
          <span
            key={i}
            className={`aspect-square rounded-[0.25em] ${
              [9, 15].includes(i) ? "bg-accent" : [3, 12, 20, 24].includes(i) ? "bg-accent/30" : "bg-paper-2"
            }`}
          />
        ))}
      </div>
    </Frame>
  );
}

const pairs: Partial<Record<ProjectKey, [React.ReactNode, React.ReactNode]>> = {
  accounting: [<AccountingBefore key="b" />, <AccountingAfter key="a" />],
  realestate: [<EstateBefore key="b" />, <EstateAfter key="a" />],
};

/** Side-by-side "before" and "after" sketch for a featured case study. */
export function BeforeAfterSketch({ project, before, after }: { project: ProjectKey; before: string; after: string }) {
  const pair = pairs[project];
  if (!pair) return null;
  return (
    <div aria-hidden className="@container grid grid-cols-2 gap-3">
      {[before, after].map((label, i) => (
        <div key={label}>
          <span className={`mb-2 inline-block rounded px-2 py-0.5 text-xs ${i === 0 ? "bg-ink text-paper" : "bg-accent text-paper"}`}>
            {label}
          </span>
          <div className="aspect-[4/5] text-[3cqw]">{pair[i]}</div>
        </div>
      ))}
    </div>
  );
}

/** Single small sketch for compact project cards without a screenshot. */
export function SmallSketch({ project }: { project: ProjectKey }) {
  if (project !== "doctor") return null;
  return (
    <div aria-hidden className="@container aspect-[16/10]">
      <div className="h-full text-[4cqw]">
        <DoctorAfter />
      </div>
    </div>
  );
}
