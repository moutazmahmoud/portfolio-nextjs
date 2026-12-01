import type { Dictionary } from "@/i18n/config";

type SliderDict = Dictionary["hero"]["slider"];

/* Decorative illustrations for the hero slider. Every size is in `em`, and the
   slider sets font-size in container units, so both panels scale as one picture. */

const sticky =
  "absolute bg-[#f3e4a6] px-[0.7em] py-[0.5em] font-display text-[1.05em] leading-snug text-ink shadow-[0_0.2em_0.5em_rgba(22,24,29,0.15)]";

// 1 = text bar, 2 = red error cell, 0 = empty
const grid = [
  [1, 1, 2, 1],
  [1, 0, 1, 1],
  [2, 1, 1, 0],
  [1, 1, 0, 2],
  [1, 2, 1, 1],
  [0, 1, 1, 1],
];

export function BeforePanel({ t }: { t: SliderDict }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-paper-2">
      {/* Spreadsheet */}
      <div className="absolute start-[4%] top-[15%] w-[50%] -rotate-2 border border-[#cfc8ba] bg-white shadow-[0_0.3em_0.8em_rgba(22,24,29,0.12)]">
        <div className="flex items-center gap-[0.4em] border-b border-[#cfc8ba] bg-[#eeeae2] px-[0.6em] py-[0.3em] text-[0.8em] text-ink-2">
          <span className="h-[0.9em] w-[0.9em] shrink-0 rounded-[0.15em] bg-[#5f7f5f]" />
          <span dir="ltr" className="truncate">
            {t.sheet}
          </span>
        </div>
        <div className="grid grid-cols-4">
          {["A", "B", "C", "D"].map((c) => (
            <span
              key={c}
              className="border-b border-e border-[#e2ddd2] bg-[#f6f3ee] py-[0.15em] text-center text-[0.7em] text-ink-3"
            >
              {c}
            </span>
          ))}
          {grid.flat().map((v, i) => (
            <span
              key={i}
              className={`flex h-[1.7em] items-center border-b border-e border-[#e2ddd2] px-[0.4em] ${v === 2 ? "bg-[#f5d6d1]" : ""}`}
            >
              {v === 1 && (
                <span className="h-[0.35em] rounded-full bg-[#c9c3b8]" style={{ width: `${45 + ((i * 17) % 45)}%` }} />
              )}
              {v === 2 && (
                <span dir="ltr" className="text-[0.75em] font-semibold text-danger">
                  #REF!
                </span>
              )}
            </span>
          ))}
        </div>
      </div>

      {/* Red scribble circling a bad cell */}
      <svg viewBox="0 0 100 60" className="absolute start-[27%] top-[36%] w-[18%] rotate-6">
        <ellipse cx="50" cy="30" rx="45" ry="22" fill="none" stroke="#b4453a" strokeWidth="3" strokeDasharray="230 30" />
      </svg>

      {/* Sticky notes */}
      <div className={`${sticky} end-[8%] top-[16%] w-[26%] rotate-3`}>{t.notes[0]}</div>
      <div className={`${sticky} start-[40%] top-[56%] w-[22%] -rotate-3`}>{t.notes[1]}</div>
      <div className={`${sticky} bottom-[10%] end-[10%] w-[24%] rotate-2`}>{t.notes[2]}</div>

      {/* WhatsApp bubbles */}
      <div className="absolute bottom-[7%] start-[5%] flex w-[34%] flex-col items-start gap-[0.5em]">
        {t.chats.map((c, i) => (
          <div
            key={c}
            className="rounded-[0.6em] rounded-es-none bg-[#dcefd2] px-[0.7em] py-[0.45em] text-[0.95em] leading-snug text-ink shadow-[0_0.1em_0.25em_rgba(22,24,29,0.12)]"
          >
            {c}
            <span dir="ltr" className="ms-[0.5em] inline-block text-[0.65em] text-ink-3">
              {i === 0 ? "11:42" : "11:47"} ✓✓
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

const chip = ["bg-accent text-paper", "bg-accent-soft text-accent", "border border-accent/40 text-accent"];
const bars = [38, 52, 44, 66, 58, 80, 72];

export function AfterPanel({ t }: { t: SliderDict }) {
  return (
    <div className="flex h-full w-full flex-col bg-white px-[1.3em] pb-[1.2em] pt-[3em]">
      <div className="flex items-center justify-between">
        <span className="font-display text-[1.5em] leading-none text-ink">{t.dashboard}</span>
        <span className="rounded-full bg-accent-soft px-[0.7em] py-[0.15em] text-[0.8em] text-accent">{t.today}</span>
      </div>

      <div className="mt-[1em] grid grid-cols-3 gap-[0.7em]">
        {t.kpis.map((k, i) => (
          <div key={k.label} className="rounded-[0.5em] border border-line px-[0.7em] py-[0.55em]">
            <div className="truncate text-[0.75em] text-ink-3">{k.label}</div>
            <div className={`text-[1.5em] font-semibold leading-tight ${i === 2 ? "text-accent" : "text-ink"}`}>
              {k.value}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-[0.9em] grid min-h-0 flex-1 grid-cols-5 gap-[0.7em]">
        <div className="col-span-3 flex flex-col rounded-[0.5em] border border-line">
          {t.rows.map((r, i) => (
            <div
              key={r.name}
              className="flex flex-1 items-center justify-between gap-[0.5em] border-b border-line px-[0.7em] last:border-b-0"
            >
              <span className="truncate text-[0.85em] text-ink">{r.name}</span>
              <span className={`whitespace-nowrap rounded-full px-[0.6em] py-[0.1em] text-[0.7em] ${chip[i]}`}>
                {r.status}
              </span>
            </div>
          ))}
        </div>
        <div className="col-span-2 flex flex-col rounded-[0.5em] border border-line p-[0.7em]">
          <span className="truncate text-[0.75em] text-ink-3">{t.chart}</span>
          <div dir="ltr" className="mt-[0.5em] flex flex-1 items-end gap-[0.35em]">
            {bars.map((h, i) => (
              <span
                key={i}
                className={`flex-1 rounded-t-[0.2em] ${i === bars.length - 2 ? "bg-accent" : "bg-accent/35"}`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
