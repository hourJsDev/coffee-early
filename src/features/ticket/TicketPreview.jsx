import { useMemo } from 'react';
import { formatEntryPrice, KHR_PER_USD } from '../field-notes/prices.js';

function BarcodeStrip({ seed }) {
  const bars = useMemo(() => {
    const widths = [1, 2, 1, 3, 1, 2, 2, 1, 1, 3, 2, 1, 2, 1, 1, 2, 3, 1, 2, 1, 1, 2, 1, 3, 1, 2, 1, 1, 2, 2, 1, 2];
    const shift = seed.length % 7;
    return [...widths.slice(shift), ...widths.slice(0, shift)];
  }, [seed]);

  return (
    <div className="flex items-stretch h-10 gap-[2px] w-full max-w-[220px]" aria-hidden="true">
      {bars.map((w, i) => (
        <span
          key={i}
          className="bg-[#141413] inline-block"
          style={{ width: `${w * 2}px`, opacity: i % 5 === 0 ? 0.85 : 1 }}
        />
      ))}
    </div>
  );
}

export default function TicketPreview({
  theme, krama, currency, passenger, serial, ticketEntries, ticketTotals, showRainBackup, showBarcode,
}) {
  return (
    <div className="lg:col-span-7 p-5 sm:p-8 lg:p-10 flex items-start justify-center">
      <div
        className="printable-ticket w-full max-w-2xl border-2 border-[#141413] shadow-[6px_6px_0_#141413] relative"
        style={{ backgroundColor: '#F9F7F1', color: '#141413' }}
      >
        <div className="h-5 w-full border-b-2 border-[#141413]" style={{ backgroundImage: krama.css }} />

        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="text-[10px] font-bold tracking-[0.22em] uppercase opacity-75">
                ONE-WAY STREET PASS
              </div>
              <h2 className="font-display text-2xl sm:text-3xl leading-tight mt-0.5">
                06:30 · CAMBODIA PASS
              </h2>
            </div>
            <div className="text-right">
              <div className="text-[10px] opacity-65">SERIAL</div>
              <div className="font-bold text-sm tracking-wider">{serial}</div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 border-2 border-[#141413] text-[11px]">
            <div className="p-2.5 border-r border-[#141413]">
              <div className="text-[9px] opacity-65">PASSENGER</div>
              <div className="font-bold truncate">{passenger || 'WALKER'}</div>
            </div>
            <div className="p-2.5 border-r border-[#141413]">
              <div className="text-[9px] opacity-65">EDITION</div>
              <div className="font-bold">{theme.label}</div>
            </div>
            <div className="p-2.5">
              <div className="text-[9px] opacity-65">STOPS</div>
              <div className="font-bold">{ticketEntries.length} SELECTED</div>
            </div>
          </div>
        </div>

        <div className="relative flex items-center my-1">
          <span
            className="w-5 h-7 border-y-2 border-r-2 border-[#141413] rounded-r-full -ml-[2px] z-10"
            style={{ backgroundColor: theme.bg }}
          />
          <div className="flex-1 border-t-2 border-dashed border-[#141413] mx-1" />
          <span
            className="w-5 h-7 border-y-2 border-l-2 border-[#141413] rounded-l-full -mr-[2px] z-10"
            style={{ backgroundColor: theme.bg }}
          />
        </div>

        <div className="p-5 sm:p-6">
          {ticketEntries.length === 0 ? (
            <div className="py-8 text-center border border-dashed border-[#141413] text-xs opacity-70">
              No stops selected. Check a box on the left to print your route.
            </div>
          ) : (
            <div className="divide-y divide-dashed divide-[#141413]">
              {ticketEntries.map((entry) => (
                <div key={entry.id} className="py-2.5 flex items-baseline justify-between gap-3 text-xs">
                  <div className="min-w-0">
                    <span className="font-bold mr-2" style={{ color: theme.accent }}>
                      {entry.id}
                    </span>
                    <span className="font-bold">{entry.name}</span>
                    <span className="font-khmer ml-2 text-[11px] opacity-80">
                      {entry.khmer}
                    </span>
                    <div className="text-[10px] opacity-65 pl-6">
                      {entry.city} · {entry.bestHour}
                    </div>
                  </div>
                  <span className="font-bold shrink-0">
                    {formatEntryPrice(entry, currency)}
                  </span>
                </div>
              ))}
            </div>
          )}

          <div className="mt-4 pt-3 border-t-2 border-dashed border-[#141413] flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-xs font-bold tracking-wider uppercase">
              EST. STREET BUDGET
            </span>
            <div className="text-right">
              <div className="font-display text-lg">
                ~{ticketTotals.minKhr.toLocaleString()}–{ticketTotals.maxKhr.toLocaleString()}៛
              </div>
              <div className="text-[10px] opacity-70">
                ~${(ticketTotals.minKhr / KHR_PER_USD).toFixed(2)}–${(ticketTotals.maxKhr / KHR_PER_USD).toFixed(2)} · Approx. only (~4,050៛ ≈ $1)
              </div>
            </div>
          </div>

          {showRainBackup && (
            <div className="mt-4 border border-[#141413] p-2.5 text-[11px] bg-[#141413]/5">
              <span className="font-bold">WEATHER NOTE: </span>
              <span>{theme.rainNote}</span>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              {showBarcode && (
                <>
                  <BarcodeStrip seed={serial} />
                  <div className="text-[10px] tracking-[0.2em] mt-1 font-bold">{serial}</div>
                </>
              )}
            </div>
            <div
              className="border-2 px-3 py-1.5 text-[10px] font-bold tracking-widest uppercase transform -rotate-6"
              style={{ borderColor: theme.accent, color: theme.accent }}
            >
              APPROVED FOR 06:30
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
