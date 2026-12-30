import { Check, Copy, Printer, RotateCcw } from 'lucide-react';
import { KRAMAS } from '../../theme.js';
import { FIELD_NOTES } from '../field-notes/fieldNotes.js';
import { formatEntryPrice, KHR_PER_USD } from '../field-notes/prices.js';
import TicketPreview from './TicketPreview.jsx';

const ROUTE_PRESETS = [
  { id: 'dawn', label: 'Dawn Loop', ids: ['01', '02', '06'] },
  { id: 'concrete', label: 'Concrete Walk', ids: ['03', '04', '10'] },
  { id: 'provincial', label: 'Kampot + BB', ids: ['07', '08', '09'] }
];

function makeSerial(passenger, ids) {
  const seed = `${passenger || 'WALKER'}-${ids.join('')}-0630`;
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 9000;
  }
  return `KH-26-${hash + 1000}`;
}

function getTicketTotals(entries) {
  return entries.reduce(
    (totals, entry) => ({
      minKhr: totals.minKhr + entry.minKhr,
      maxKhr: totals.maxKhr + entry.maxKhr,
    }),
    { minKhr: 0, maxKhr: 0 }
  );
}

export default function RouteTicket({
  theme, krama, onKramaChange, currency, passenger, onPassengerChange, stampedIds,
  onClearStamps, ticketIds, onTicketIdsChange, onToggleTicketStop, appearance,
  onAppearanceChange, copiedKey, copyText, flashToast,
}) {
  const { showRainBackup, showBarcode } = appearance;
  const ticketEntries = FIELD_NOTES.filter((note) => ticketIds.includes(note.id));
  const ticketTotals = getTicketTotals(ticketEntries);
  const serial = makeSerial(passenger, ticketIds);

  function handleCopyTicket() {
    const lines = [
      `06:30 · CAMBODIA PASS [${serial}]`,
      `PASSENGER: ${passenger || 'WALKER'} | ${theme.label}`,
      '--------------------------------',
      ...ticketEntries.map(
        (e) => `[${e.id}] ${e.name} (${e.khmer}) — ${e.bestHour} — ${formatEntryPrice(e, currency)}`
      ),
      '--------------------------------',
      `EST. BUDGET: ~${ticketTotals.minKhr.toLocaleString()}–${ticketTotals.maxKhr.toLocaleString()}៛ (~$${(ticketTotals.minKhr / KHR_PER_USD).toFixed(2)}–$${(ticketTotals.maxKhr / KHR_PER_USD).toFixed(2)})`
    ];
    if (showRainBackup) lines.push(`NOTE: ${theme.rainNote}`);
    copyText(lines.join('\n'), 'ticket');
  }

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 border-b-2 border-[#141413]">
      <div className="lg:col-span-5 p-5 sm:p-7 border-b-2 lg:border-b-0 lg:border-r border-[#141413] no-print space-y-6">
        <div>
          <span className="text-[10px] font-bold tracking-[0.2em] uppercase opacity-70">
            TRIP TICKET PRINTER
          </span>
          <h1 className="font-display text-3xl sm:text-4xl leading-none mt-1">
            BUILD A PASS
          </h1>
        </div>

        <div>
          <label className="block text-[11px] font-bold tracking-wider uppercase mb-1.5">
            PASSENGER / HANDLE
          </label>
          <input
            type="text"
            value={passenger}
            onChange={(e) => onPassengerChange(e.target.value.toUpperCase())}
            maxLength={24}
            placeholder="WALKER"
            className="w-full border-2 border-[#141413] px-3 py-2 text-sm font-bold tracking-wider focus:outline-none focus:shadow-[3px_3px_0_#141413]"
            style={{ backgroundColor: theme.paper }}
          />
        </div>

        <div>
          <span className="block text-[11px] font-bold tracking-wider uppercase mb-2">
            QUICK ROUTE PRESETS
          </span>
          <div className="flex flex-wrap gap-2">
            {ROUTE_PRESETS.map((preset) => (
              <button
                key={preset.id}
                onClick={() => {
                  onTicketIdsChange(preset.ids);
                  flashToast(`LOADED: ${preset.label.toUpperCase()}`);
                }}
                className="border border-[#141413] px-2.5 py-1.5 text-[11px] font-bold hover:bg-[#141413] hover:text-[#F9F7F1] transition-colors cursor-pointer"
                style={{ backgroundColor: theme.paper }}
              >
                {preset.label}
              </button>
            ))}
            <button
              onClick={() => {
                if (stampedIds.length === 0) {
                  flashToast('STAMP SOME STOPS FIRST');
                  return;
                }
                onTicketIdsChange(stampedIds);
                flashToast('LOADED YOUR STAMPED STOPS');
              }}
              className="border border-[#141413] px-2.5 py-1.5 text-[11px] font-bold cursor-pointer"
              style={{ backgroundColor: theme.accent, color: '#F9F7F1' }}
            >
              My Stamped ({stampedIds.length})
            </button>
          </div>
        </div>

        <div>
          <span className="block text-[11px] font-bold tracking-wider uppercase mb-2">
            PICK STOPS ({ticketIds.length}/10)
          </span>
          <div className="border-2 border-[#141413] max-h-64 overflow-y-auto divide-y divide-[#141413]" style={{ backgroundColor: theme.paper }}>
            {FIELD_NOTES.map((entry) => {
              const checked = ticketIds.includes(entry.id);
              return (
                <label
                  key={entry.id}
                  className="flex items-center justify-between gap-2 px-3 py-2 text-xs cursor-pointer hover:bg-[#141413]/5"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleTicketStop(entry.id)}
                      className="accent-[#141413] w-3.5 h-3.5 shrink-0"
                    />
                    <span className="font-bold opacity-70">{entry.id}</span>
                    <span className="truncate font-medium">{entry.name}</span>
                  </div>
                  <span className="text-[10px] font-bold shrink-0 opacity-75">
                    {formatEntryPrice(entry, currency)}
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        <div className="space-y-3">
          <div>
            <span className="block text-[11px] font-bold tracking-wider uppercase mb-2">
              KRAMA STRIP (GLOBAL)
            </span>
            <div className="flex flex-wrap gap-2">
              {Object.values(KRAMAS).map((sw) => (
                <button
                  key={sw.id}
                  onClick={() => onKramaChange(sw.id)}
                  className="flex items-center gap-1.5 border border-[#141413] px-2 py-1 text-[10px] font-bold cursor-pointer"
                  style={{
                    backgroundColor: krama.id === sw.id ? '#141413' : theme.paper,
                    color: krama.id === sw.id ? theme.paper : '#141413'
                  }}
                >
                  <span
                    className="w-3.5 h-3.5 border border-[#141413] inline-block"
                    style={{ backgroundImage: sw.css }}
                  />
                  <span>{sw.name}</span>
                </button>
              ))}
            </div>
          </div>

          <label className="flex items-center gap-2 text-xs cursor-pointer">
            <input
              type="checkbox"
              checked={showRainBackup}
              onChange={(e) => onAppearanceChange({ showRainBackup: e.target.checked })}
              className="accent-[#141413]"
            />
            <span>Include rainy-day backup note</span>
          </label>

          <label className="flex items-center gap-2 text-xs cursor-pointer">
            <input
              type="checkbox"
              checked={showBarcode}
              onChange={(e) => onAppearanceChange({ showBarcode: e.target.checked })}
              className="accent-[#141413]"
            />
            <span>Show barcode & serial</span>
          </label>
        </div>

        <div className="flex flex-wrap gap-2 pt-2">
          <button
            onClick={handleCopyTicket}
            className="flex-1 flex items-center justify-center gap-1.5 border-2 border-[#141413] px-4 py-2.5 text-xs font-bold shadow-[3px_3px_0_#141413] cursor-pointer"
            style={{ backgroundColor: theme.paper }}
          >
            {copiedKey === 'ticket' ? <Check size={14} /> : <Copy size={14} />}
            <span>{copiedKey === 'ticket' ? 'COPIED!' : 'COPY TEXT'}</span>
          </button>
          <button
            onClick={() => window.print()}
            className="flex-1 flex items-center justify-center gap-1.5 border-2 border-[#141413] px-4 py-2.5 text-xs font-bold shadow-[3px_3px_0_#141413] cursor-pointer"
            style={{ backgroundColor: theme.accent, color: '#F9F7F1' }}
          >
            <Printer size={14} />
            <span>PRINT TICKET</span>
          </button>
          <button
            onClick={() => {
              onClearStamps();
              flashToast('STAMPS CLEARED');
            }}
            className="w-full flex items-center justify-center gap-1.5 border border-[#141413] px-3 py-2 text-[11px] font-bold hover:bg-[#141413] hover:text-[#F9F7F1] transition-colors cursor-pointer"
          >
            <RotateCcw size={12} />
            <span>RESET STAMPS</span>
          </button>
        </div>
      </div>
      <TicketPreview
        theme={theme}
        krama={krama}
        currency={currency}
        passenger={passenger}
        serial={serial}
        ticketEntries={ticketEntries}
        ticketTotals={ticketTotals}
        showRainBackup={showRainBackup}
        showBarcode={showBarcode}
      />
    </section>
  );
}
