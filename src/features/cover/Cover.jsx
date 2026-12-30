import { ArrowRight, Check, Copy, Ticket } from 'lucide-react';
import PhnomPenhClock from '../../layout/PhnomPenhClock.jsx';
import { KRAMAS } from '../../theme.js';
import { FIELD_NOTES } from '../field-notes/fieldNotes.js';
import { formatEntryPrice } from '../field-notes/prices.js';
import { CORNER_PHRASES, ROLL_CALL_RITUALS } from './content.js';

const featuredNotes = ['01', '04', '09'].map((id) => FIELD_NOTES.find((note) => note.id === id));

export default function Cover({
  theme, krama, onKramaChange, currency, checkedRituals, onToggleRitual,
  phraseIndex, onNextPhrase, copiedKey, copyText, onOpenIndex, onOpenTicket, onOpenNote,
}) {
  const activePhrase = CORNER_PHRASES[phraseIndex];

  return (
    <div>
      <section className="grid grid-cols-1 lg:grid-cols-12 border-b-2 border-[#141413]">
        <div className="lg:col-span-8 p-5 sm:p-8 lg:p-10 border-b-2 lg:border-b-0 lg:border-r border-[#141413]">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span className="text-[11px] font-bold tracking-[0.18em] uppercase opacity-80">
              FIELD ZINE / CAMBODIA / NO AI GLOSS
            </span>
            <span className="text-[11px] font-bold border border-[#141413] px-2 py-0.5">
              <PhnomPenhClock prefix="PP " fallback="UTC+7" />
            </span>
          </div>

          <h1 className="font-display text-[clamp(3.1rem,8.5vw,6.8rem)] leading-[0.92] uppercase tracking-tight">
            <span className="block">EARLY.</span>
            <span
              className="block font-khmer font-bold py-1 leading-[1.35]"
              style={{ color: theme.accent }}
            >
              កាហ្វេ.
            </span>
            <span className="block">CONCRETE.</span>
          </h1>

          <div
            className="mt-7 border-2 border-[#141413] p-5 sm:p-7 relative"
            style={{ backgroundImage: krama.css }}
          >
            <div
              className="border-2 border-[#141413] p-4 sm:p-5 max-w-xl shadow-[4px_4px_0_#141413]"
              style={{ backgroundColor: theme.paper }}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="font-display text-4xl sm:text-5xl leading-none block">
                    06:30
                  </span>
                  <span className="font-khmer text-xs sm:text-sm font-semibold block mt-1">
                    កត់ត្រាវប្បធម៌ពេលព្រឹក
                  </span>
                </div>
                <span
                  className="inline-block border-2 px-2 py-1 text-[10px] font-bold tracking-widest uppercase transform -rotate-6 shrink-0"
                  style={{ borderColor: theme.accent, color: theme.accent }}
                >
                  ISSUE 04 / 2026
                </span>
              </div>
              <p className="mt-3 pt-3 border-t border-dashed border-[#141413] text-xs sm:text-sm font-medium leading-relaxed">
                {theme.bannerCaption}
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-bold tracking-widest uppercase mr-1 opacity-75">
              KRAMA WEAVE:
            </span>
            {Object.values(KRAMAS).map((sw) => {
              const active = krama.id === sw.id;
              return (
                <button
                  key={sw.id}
                  onClick={() => onKramaChange(sw.id)}
                  className="flex items-center gap-2 border-2 border-[#141413] px-2.5 py-1.5 text-[11px] font-bold cursor-pointer transition-all"
                  style={{
                    backgroundColor: active ? '#141413' : theme.paper,
                    color: active ? theme.paper : '#141413',
                    boxShadow: active ? `3px 3px 0 ${theme.accent}` : 'none'
                  }}
                >
                  <span
                    className="w-4 h-4 border border-[#141413] inline-block shrink-0"
                    style={{ backgroundImage: sw.css }}
                  />
                  <span className="font-khmer leading-none">{sw.khmer}</span>
                  <span>{sw.name}</span>
                </button>
              );
            })}
          </div>

          <p className="mt-6 max-w-2xl text-sm sm:text-[15px] leading-relaxed font-medium">
            A tiny hand-built index about Cambodia before the rush: plastic stools, poured concrete domes, street breakfasts that cost less than bottled sunscreen, and the quiet hour after rain. No sponsored lists, no travel-brochure adjectives.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={onOpenIndex}
              className="flex items-center gap-2 border-2 border-[#141413] px-5 py-3 text-xs font-bold tracking-wider uppercase shadow-[4px_4px_0_#141413] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#141413] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer"
              style={{ backgroundColor: theme.accent, color: '#F9F7F1' }}
            >
              <span>OPEN THE INDEX (10)</span>
              <ArrowRight size={15} />
            </button>
            <button
              onClick={onOpenTicket}
              className="flex items-center gap-2 border-2 border-[#141413] px-5 py-3 text-xs font-bold tracking-wider uppercase shadow-[4px_4px_0_#141413] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#141413] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer"
              style={{ backgroundColor: theme.paper, color: '#141413' }}
            >
              <Ticket size={15} />
              <span>PRINT A TICKET</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col">
          <div className="p-5 sm:p-6 border-b border-[#141413] flex-1">
            <div className="flex items-center justify-between border-b-2 border-[#141413] pb-2 mb-4">
              <h2 className="text-xs font-bold tracking-[0.16em] uppercase">
                06:30 ROLL CALL
              </h2>
              <span
                className="text-[11px] font-bold px-1.5 py-0.5 border border-[#141413]"
                style={{
                  backgroundColor:
                    checkedRituals.length === ROLL_CALL_RITUALS.length ? theme.accent : theme.paper,
                  color:
                    checkedRituals.length === ROLL_CALL_RITUALS.length ? '#F9F7F1' : '#141413'
                }}
              >
                {checkedRituals.length}/{ROLL_CALL_RITUALS.length}
              </span>
            </div>

            <ul className="space-y-2.5">
              {ROLL_CALL_RITUALS.map((r) => {
                const done = checkedRituals.includes(r.id);
                return (
                  <li key={r.id}>
                    <button
                      onClick={() => onToggleRitual(r.id)}
                      className="w-full flex items-start gap-2.5 text-left text-xs sm:text-[13px] py-1.5 border-b border-dashed border-[#141413]/40 hover:opacity-80 cursor-pointer"
                    >
                      <span
                        className="w-4 h-4 mt-0.5 border-2 border-[#141413] shrink-0 flex items-center justify-center"
                        style={{ backgroundColor: done ? theme.accent : 'transparent' }}
                      >
                        {done && <Check size={11} color="#F9F7F1" strokeWidth={3} />}
                      </span>
                      <span
                        className={done ? 'line-through opacity-75' : ''}
                        style={{ color: done ? theme.accent : theme.ink }}
                      >
                        {r.text}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <p className="mt-4 text-[10px] opacity-65">
              Saved automatically in local browser memory.
            </p>
          </div>

          <div className="p-5 sm:p-6" style={{ backgroundColor: theme.paper }}>
            <div className="flex items-center justify-between border-b-2 border-[#141413] pb-2 mb-4">
              <h2 className="text-xs font-bold tracking-[0.16em] uppercase">
                HEARD ON THE CORNER
              </h2>
              <span className="text-[10px] font-bold opacity-70">
                0{phraseIndex + 1}/0{CORNER_PHRASES.length}
              </span>
            </div>

            <div className="border-2 border-[#141413] p-4 shadow-[4px_4px_0_#141413]" style={{ backgroundColor: theme.bg }}>
              <div className="font-khmer text-2xl font-bold leading-relaxed">
                {activePhrase.khmer}
              </div>
              <div className="mt-1 text-sm font-bold" style={{ color: theme.accent }}>
                {activePhrase.rom}
              </div>
              <div className="text-xs font-semibold mt-1">{activePhrase.meaning}</div>
              <p className="mt-2 pt-2 border-t border-dashed border-[#141413]/50 text-[11px] leading-relaxed opacity-85">
                {activePhrase.nuance}
              </p>

              <div className="mt-4 flex items-center gap-2">
                <button
                  onClick={() => copyText(`${activePhrase.khmer} (${activePhrase.rom})`, 'corner-phrase')}
                  className="flex-1 flex items-center justify-center gap-1.5 border border-[#141413] px-2.5 py-1.5 text-[11px] font-bold bg-[#141413] text-[#F9F7F1] hover:opacity-90 cursor-pointer"
                >
                  {copiedKey === 'corner-phrase' ? <Check size={12} /> : <Copy size={12} />}
                  <span>{copiedKey === 'corner-phrase' ? 'COPIED' : 'COPY PHRASE'}</span>
                </button>
                <button
                  onClick={onNextPhrase}
                  className="border border-[#141413] px-3 py-1.5 text-[11px] font-bold hover:bg-[#141413] hover:text-[#F9F7F1] transition-colors cursor-pointer"
                  style={{ backgroundColor: theme.paper }}
                >
                  NEXT ↻
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div
        className="marquee-wrap overflow-hidden border-b border-[#141413] py-2.5 text-[11px] sm:text-xs font-bold tracking-wider uppercase"
        style={{ backgroundColor: '#141413', color: theme.paper }}
      >
        <div className="animate-marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8 whitespace-nowrap">
              <span>PHNOM PENH · 11.55°N</span>
              <span className="font-khmer font-semibold leading-none" style={{ color: theme.secondary }}>
                កាហ្វេទឹកកក ~4,000៛
              </span>
              <span>KAMPOT · 10.61°N</span>
              <span className="font-khmer font-semibold leading-none" style={{ color: theme.secondary }}>
                បាយសាច់ជ្រូក ~6,000៛
              </span>
              <span>BATTAMBANG · 13.09°N</span>
              <span className="font-khmer font-semibold leading-none" style={{ color: theme.secondary }}>
                នំបញ្ចុក ~5,000៛
              </span>
              <span>SIEM REAP · 13.36°N</span>
              <span>·</span>
            </div>
          ))}
        </div>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-3 border-b-2 border-[#141413]">
        {featuredNotes.map((entry, idx) => (
          <button
            key={entry.id}
            onClick={() => onOpenNote(entry.id)}
            className={`text-left group cursor-pointer transition-colors hover:bg-[#141413]/5 flex flex-col ${
              idx < 2 ? 'border-b md:border-b-0 md:border-r border-[#141413]' : ''
            }`}
          >
            <div className="h-3 w-full border-b border-[#141413]" style={{ backgroundImage: krama.css }} />
            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-4xl leading-none" style={{ color: theme.accent }}>
                    {entry.id}
                  </span>
                  <span className="text-[10px] font-bold tracking-widest border border-[#141413] px-1.5 py-0.5">
                    {entry.city}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg leading-tight group-hover:underline">
                  {entry.name}
                </h3>
                <div className="font-khmer text-sm font-semibold mt-1 opacity-85">
                  {entry.khmer}
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-dashed border-[#141413] flex items-center justify-between text-[11px] font-bold">
                <span>{formatEntryPrice(entry, currency)}</span>
                <span className="group-hover:translate-x-1 transition-transform">OPEN CARD →</span>
              </div>
            </div>
          </button>
        ))}
      </section>
    </div>
  );
}
