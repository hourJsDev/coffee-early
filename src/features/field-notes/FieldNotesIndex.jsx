import { LayoutGrid, List, Search } from 'lucide-react';
import { CATEGORIES, CITIES, FIELD_NOTES } from './fieldNotes.js';
import { formatEntryPrice } from './prices.js';
import NoteRatings from './NoteRatings.jsx';

export default function FieldNotesIndex({
  theme, krama, currency, onToggleCurrency, filters, onFilterChange,
  onResetFilters, stampedIds, ticketIds, onOpenNote,
}) {
  const { search, city, category, stampedOnly, viewMode } = filters;
  const query = search.trim().toLowerCase();
  const filteredNotes = FIELD_NOTES.filter((note) => {
    if (city !== 'ALL' && note.city !== city) return false;
    if (category !== 'ALL' && note.category !== category) return false;
    if (stampedOnly && !stampedIds.includes(note.id)) return false;

    return [note.name, note.khmer, note.city, note.category, note.note].some((text) =>
      text.toLowerCase().includes(query)
    );
  });

  return (
    <section className="p-4 sm:p-6 lg:p-8 border-b-2 border-[#141413]">
      <div className="border-b-2 border-[#141413] pb-5 flex flex-col gap-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase opacity-75">
              CAMBODIA FIELD ARCHIVE
            </span>
            <h1 className="font-display text-4xl sm:text-5xl leading-none mt-1">
              FIELD INDEX
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="border border-[#141413] px-2.5 py-1 text-xs font-bold">
              {filteredNotes.length} / {FIELD_NOTES.length} SHOWN
            </span>
            <button
              onClick={onToggleCurrency}
              className="border-2 border-[#141413] px-2.5 py-1 text-xs font-bold cursor-pointer hover:bg-[#141413] hover:text-[#F9F7F1] transition-colors"
              style={{ backgroundColor: theme.paper }}
            >
              {currency === 'KHR' ? '៛ KHR' : '~USD'}
            </button>
            <div className="flex border-2 border-[#141413]">
              <button
                onClick={() => onFilterChange({ viewMode: 'ledger' })}
                className="flex items-center gap-1 px-2.5 py-1 text-xs font-bold cursor-pointer"
                style={{
                  backgroundColor: viewMode === 'ledger' ? '#141413' : theme.paper,
                  color: viewMode === 'ledger' ? theme.paper : '#141413'
                }}
              >
                <List size={13} />
                <span>LEDGER</span>
              </button>
              <button
                onClick={() => onFilterChange({ viewMode: 'cards' })}
                className="flex items-center gap-1 px-2.5 py-1 text-xs font-bold border-l-2 border-[#141413] cursor-pointer"
                style={{
                  backgroundColor: viewMode === 'cards' ? '#141413' : theme.paper,
                  color: viewMode === 'cards' ? theme.paper : '#141413'
                }}
              >
                <LayoutGrid size={13} />
                <span>CARDS</span>
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-3 lg:items-center justify-between">
          <div className="relative max-w-sm w-full">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-60" />
            <input
              type="text"
              value={search}
              onChange={(e) => onFilterChange({ search: e.target.value })}
              placeholder="Search English, ខ្មែរ, city, notes..."
              className="w-full border-2 border-[#141413] pl-9 pr-3 py-1.5 text-xs focus:outline-none focus:shadow-[3px_3px_0_#141413]"
              style={{ backgroundColor: theme.paper }}
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => onFilterChange({ stampedOnly: !stampedOnly })}
              className="border-2 border-[#141413] px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase cursor-pointer mr-1"
              style={{
                backgroundColor: stampedOnly ? theme.accent : theme.paper,
                color: stampedOnly ? '#F9F7F1' : '#141413'
              }}
            >
              STAMPED ONLY ({stampedIds.length})
            </button>
            {(search || city !== 'ALL' || category !== 'ALL' || stampedOnly) && (
              <button
                onClick={onResetFilters}
                className="text-[10px] font-bold underline px-2 py-1 cursor-pointer"
              >
                RESET
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 sm:gap-6 text-[10px] font-bold">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="opacity-60 mr-1">CITY:</span>
            {CITIES.map((c) => (
              <button
                key={c}
                onClick={() => onFilterChange({ city: c })}
                className="border border-[#141413] px-2 py-0.5 cursor-pointer"
                style={{
                  backgroundColor: city === c ? '#141413' : 'transparent',
                  color: city === c ? theme.paper : '#141413'
                }}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="opacity-60 mr-1">TYPE:</span>
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => onFilterChange({ category: c })}
                className="border border-[#141413] px-2 py-0.5 cursor-pointer"
                style={{
                  backgroundColor: category === c ? theme.accent : 'transparent',
                  color: category === c ? '#F9F7F1' : '#141413'
                }}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filteredNotes.length === 0 ? (
        <div className="py-16 text-center border-2 border-dashed border-[#141413] mt-6">
          <p className="font-display text-2xl">NO ENTRIES MATCH.</p>
          <p className="text-xs mt-2 opacity-75">Try clearing a city, type, or stamped filter.</p>
        </div>
      ) : viewMode === 'ledger' ? (
        <div className="overflow-x-auto mt-5 border-2 border-[#141413]" style={{ backgroundColor: theme.paper }}>
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b-2 border-[#141413] bg-[#141413] text-[#F9F7F1] text-[10px] tracking-widest uppercase">
                <th className="p-3 w-12">NO.</th>
                <th className="p-3">TITLE / ឈ្មោះ</th>
                <th className="p-3">CITY</th>
                <th className="p-3">TYPE</th>
                <th className="p-3">BEST HOUR</th>
                <th className="p-3">EST. COST</th>
                <th className="p-3 text-right">STATUS</th>
              </tr>
            </thead>
            <tbody>
              {filteredNotes.map((entry) => {
                const isStamped = stampedIds.includes(entry.id);
                const inTicket = ticketIds.includes(entry.id);
                return (
                  <tr
                    key={entry.id}
                    onClick={() => onOpenNote(entry.id)}
                    className="border-b border-[#141413] hover:bg-[#141413]/5 cursor-pointer transition-colors"
                  >
                    <td className="p-3 font-display text-base" style={{ color: theme.accent }}>
                      {entry.id}
                    </td>
                    <td className="p-3">
                      <div className="font-bold">{entry.name}</div>
                      <div className="font-khmer text-[12px] opacity-80">{entry.khmer}</div>
                    </td>
                    <td className="p-3 whitespace-nowrap text-[11px]">{entry.city}</td>
                    <td className="p-3 whitespace-nowrap">
                      <span className="border border-[#141413] px-1.5 py-0.5 text-[10px] font-bold">
                        {entry.category}
                      </span>
                    </td>
                    <td className="p-3 whitespace-nowrap">{entry.bestHour}</td>
                    <td className="p-3 whitespace-nowrap font-bold">
                      {formatEntryPrice(entry, currency)}
                    </td>
                    <td className="p-3 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        {isStamped && (
                          <span
                            className="border-2 px-1.5 py-0.5 text-[9px] font-bold transform -rotate-3 inline-block"
                            style={{ borderColor: theme.accent, color: theme.accent }}
                          >
                            VISITED
                          </span>
                        )}
                        {inTicket && (
                          <span className="bg-[#141413] text-[#F9F7F1] px-1.5 py-0.5 text-[9px] font-bold">
                            TICKET
                          </span>
                        )}
                        {!isStamped && !inTicket && (
                          <span className="opacity-45 text-[10px]">VIEW →</span>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
          {filteredNotes.map((entry) => {
            const isStamped = stampedIds.includes(entry.id);
            return (
              <article
                key={entry.id}
                onClick={() => onOpenNote(entry.id)}
                className="border-2 border-[#141413] shadow-[4px_4px_0_#141413] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#141413] transition-all cursor-pointer flex flex-col relative"
                style={{ backgroundColor: theme.paper }}
              >
                <div className="h-2.5 w-full border-b border-[#141413]" style={{ backgroundImage: krama.css }} />
                <div className="p-4 flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-display text-3xl leading-none" style={{ color: theme.accent }}>
                      {entry.id}
                    </span>
                    <div className="flex flex-col items-end gap-1">
                      <span className="text-[10px] font-bold border border-[#141413] px-1.5 py-0.5">
                        {entry.city}
                      </span>
                      {isStamped && (
                        <span
                          className="text-[9px] font-bold border-2 px-1.5 py-0.5 transform -rotate-6"
                          style={{ borderColor: theme.accent, color: theme.accent }}
                        >
                          VISITED
                        </span>
                      )}
                    </div>
                  </div>

                  <h2 className="mt-3 font-display text-lg leading-tight">{entry.name}</h2>
                  <div className="font-khmer text-sm font-semibold opacity-85 mt-0.5">
                    {entry.khmer}
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed opacity-85 flex-1">
                    {entry.note}
                  </p>

                  <div className="mt-4 pt-3 border-t border-dashed border-[#141413] space-y-1.5">
                    <NoteRatings note={entry} theme={theme} />
                  </div>

                  <div className="mt-3 pt-2 border-t border-[#141413] flex items-center justify-between text-[11px] font-bold">
                    <span>{entry.bestHour}</span>
                    <span>{formatEntryPrice(entry, currency)}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
