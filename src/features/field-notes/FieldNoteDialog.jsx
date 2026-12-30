import { useEffect } from 'react';
import { Check, Copy, Plus, Stamp, X } from 'lucide-react';
import NoteRatings from './NoteRatings.jsx';
import { formatEntryPrice } from './prices.js';

export default function FieldNoteDialog({
  note, theme, seasonKey, krama, currency, stamped, inTicket,
  animateStamp, copiedKey, copyText, onClose, onToggleStamp, onToggleTicketStop,
}) {
  const copyKey = `modal-${note.id}`;

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === 'Escape') onClose();
    }

    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-[#141413]/70 no-print"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl max-h-[90vh] overflow-y-auto border-2 border-[#141413] shadow-[8px_8px_0_#141413] relative"
        style={{ backgroundColor: theme.paper }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-4 w-full border-b-2 border-[#141413]" style={{ backgroundImage: krama.css }} />

        <div className="p-5 border-b border-[#141413] flex items-start justify-between gap-3 relative">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold tracking-wider">
              <span className="bg-[#141413] text-[#F9F7F1] px-1.5 py-0.5">
                NO. {note.id}
              </span>
              <span className="border border-[#141413] px-1.5 py-0.5">{note.city}</span>
              <span className="border border-[#141413] px-1.5 py-0.5">{note.category}</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl leading-tight mt-2">
              {note.name}
            </h2>
            <div className="font-khmer text-base font-semibold mt-1" style={{ color: theme.accent }}>
              {note.khmer}
            </div>
          </div>

          {stamped && (
            <div
              key={animateStamp ? 'anim' : 'static'}
              className={`pointer-events-none absolute right-14 top-6 border-[3px] px-2.5 py-1 text-xs font-bold tracking-[0.2em] uppercase ${
                animateStamp ? 'animate-stamp' : 'transform -rotate-6'
              }`}
              style={{ borderColor: theme.accent, color: theme.accent, backgroundColor: theme.paper }}
            >
              VISITED
            </div>
          )}

          <button
            onClick={onClose}
            className="border-2 border-[#141413] p-1 hover:bg-[#141413] hover:text-[#F9F7F1] transition-colors cursor-pointer shrink-0"
            aria-label="Close card"
          >
            <X size={16} />
          </button>
        </div>

        <div className="p-5 space-y-5">
          <div className="grid grid-cols-2 border border-[#141413] text-xs">
            <div className="p-3 border-r border-[#141413]">
              <div className="text-[10px] opacity-65">BEST HOUR</div>
              <div className="font-bold mt-0.5">{note.bestHour}</div>
            </div>
            <div className="p-3">
              <div className="text-[10px] opacity-65">APPROX. COST</div>
              <div className="font-bold mt-0.5">
                {formatEntryPrice(note, currency)}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-y border-dashed border-[#141413] py-3">
            <NoteRatings note={note} theme={theme} />
          </div>

          <div>
            <div className="text-[10px] font-bold tracking-widest uppercase opacity-65 mb-1">
              FIELD NOTE
            </div>
            <p className="text-xs sm:text-sm leading-relaxed">{note.note}</p>

            <div
              className="mt-3 p-3 border-l-4 text-xs leading-relaxed"
              style={{ borderColor: theme.accent, backgroundColor: theme.bg }}
            >
              <span className="font-bold">
                {seasonKey === 'DRY' ? 'DRY TIP: ' : 'MONSOON TIP: '}
              </span>
              <span>
                {seasonKey === 'DRY' ? note.dryTip : note.monsoonTip}
              </span>
            </div>
          </div>

          <div className="border border-[#141413] p-3 flex flex-wrap items-center justify-between gap-2" style={{ backgroundColor: theme.bg }}>
            <div>
              <div className="text-[10px] font-bold tracking-widest uppercase opacity-65">
                HOW TO SAY IT
              </div>
              <div className="font-khmer text-base font-bold mt-0.5">
                {note.orderKh}
              </div>
              <div className="text-[11px] opacity-80">{note.orderRom}</div>
            </div>
            <button
              onClick={() =>
                copyText(`${note.orderKh} (${note.orderRom})`, copyKey)
              }
              className="flex items-center gap-1 border border-[#141413] px-2.5 py-1.5 text-[11px] font-bold bg-[#141413] text-[#F9F7F1] cursor-pointer"
            >
              {copiedKey === copyKey ? <Check size={12} /> : <Copy size={12} />}
              <span>{copiedKey === copyKey ? 'COPIED' : 'COPY'}</span>
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
            <button
              onClick={() => onToggleStamp(note.id)}
              className="flex-1 flex items-center justify-center gap-2 border-2 border-[#141413] px-4 py-3 text-xs font-bold shadow-[3px_3px_0_#141413] cursor-pointer"
              style={{
                backgroundColor: stamped ? '#141413' : theme.accent,
                color: '#F9F7F1'
              }}
            >
              <Stamp size={15} />
              <span className="font-khmer leading-none">
                {stamped ? 'STAMPED · ទៅរួចហើយ' : 'STAMP IT / ទៅរួចហើយ'}
              </span>
            </button>

            <button
              onClick={() => onToggleTicketStop(note.id)}
              className="flex-1 flex items-center justify-center gap-2 border-2 border-[#141413] px-4 py-3 text-xs font-bold shadow-[3px_3px_0_#141413] cursor-pointer"
              style={{
                backgroundColor: inTicket ? theme.secondary : theme.paper,
                color: '#141413'
              }}
            >
              {inTicket ? <Check size={15} /> : <Plus size={15} />}
              <span>
                {inTicket ? 'IN TICKET ✓' : '+ ADD TO TICKET'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
