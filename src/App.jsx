import { useEffect, useState } from 'react';
import Cover from './features/cover/Cover.jsx';
import { CORNER_PHRASES } from './features/cover/content.js';
import FieldNoteDialog from './features/field-notes/FieldNoteDialog.jsx';
import FieldNotesIndex from './features/field-notes/FieldNotesIndex.jsx';
import { FIELD_NOTES } from './features/field-notes/fieldNotes.js';
import RouteTicket from './features/ticket/RouteTicket.jsx';
import useFeedback from './hooks/useFeedback.js';
import useJournal from './hooks/useJournal.js';
import Colophon from './layout/Colophon.jsx';
import Masthead from './layout/Masthead.jsx';
import { KRAMAS, SEASONS } from './theme.js';

const DEFAULT_FILTERS = { search: '', city: 'ALL', category: 'ALL', stampedOnly: false };
const DEFAULT_APPEARANCE = { showRainBackup: true, showBarcode: true };

function toggleId(ids, id) {
  return ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id];
}

export default function App() {
  const [journal, setJournal] = useJournal();
  const [page, setPage] = useState('front');
  const [filters, setFilters] = useState({ ...DEFAULT_FILTERS, viewMode: 'ledger' });
  const [appearance, setAppearance] = useState(DEFAULT_APPEARANCE);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [selectedNoteId, setSelectedNoteId] = useState(null);
  const [stampAnimation, setStampAnimation] = useState(null);
  const { toast, copiedKey, flashToast, copyText } = useFeedback();

  const { season, currency, stampedIds, ticketIds, checkedRituals, passenger } = journal;
  const theme = SEASONS[season];
  const krama = KRAMAS[journal.krama];
  const selectedNote = FIELD_NOTES.find((note) => note.id === selectedNoteId);

  useEffect(() => {
    if (!stampAnimation) return;
    const timer = setTimeout(() => setStampAnimation(null), 500);
    return () => clearTimeout(timer);
  }, [stampAnimation]);

  function updateJournal(changes) {
    setJournal((current) => ({ ...current, ...changes }));
  }

  function updateFilters(changes) {
    setFilters((current) => ({ ...current, ...changes }));
  }

  function openIndex(stampedOnly) {
    updateFilters({ stampedOnly });
    setPage('index');
  }

  function toggleStamp(id) {
    if (!stampedIds.includes(id)) setStampAnimation({ id });
    setJournal((current) => ({ ...current, stampedIds: toggleId(current.stampedIds, id) }));
  }

  function toggleTicketStop(id) {
    setJournal((current) => ({ ...current, ticketIds: toggleId(current.ticketIds, id) }));
  }

  function toggleRitual(id) {
    setJournal((current) => ({ ...current, checkedRituals: toggleId(current.checkedRituals, id) }));
  }

  return (
    <div
      className="zine min-h-screen transition-colors duration-300 relative"
      style={{ backgroundColor: theme.bg, color: theme.ink }}
    >
      <div className="paper-grain fixed inset-0 pointer-events-none z-50" aria-hidden="true" />

      <Masthead
        page={page}
        onNavigate={setPage}
        theme={theme}
        seasonKey={season}
        onToggleSeason={() => updateJournal({ season: season === 'DRY' ? 'MONSOON' : 'DRY' })}
        stampedCount={stampedIds.length}
        onViewStamped={() => openIndex(true)}
      />

      <main className="max-w-[1380px] mx-auto">
        {page === 'front' && (
          <Cover
            theme={theme}
            krama={krama}
            onKramaChange={(krama) => updateJournal({ krama })}
            currency={currency}
            checkedRituals={checkedRituals}
            onToggleRitual={toggleRitual}
            phraseIndex={phraseIndex}
            onNextPhrase={() => setPhraseIndex((index) => (index + 1) % CORNER_PHRASES.length)}
            copiedKey={copiedKey}
            copyText={copyText}
            onOpenIndex={() => openIndex(false)}
            onOpenTicket={() => setPage('ticket')}
            onOpenNote={setSelectedNoteId}
          />
        )}

        {page === 'index' && (
          <FieldNotesIndex
            theme={theme}
            krama={krama}
            currency={currency}
            onToggleCurrency={() => updateJournal({ currency: currency === 'KHR' ? 'USD' : 'KHR' })}
            filters={filters}
            onFilterChange={updateFilters}
            onResetFilters={() => updateFilters(DEFAULT_FILTERS)}
            stampedIds={stampedIds}
            ticketIds={ticketIds}
            onOpenNote={setSelectedNoteId}
          />
        )}

        {page === 'ticket' && (
          <RouteTicket
            theme={theme}
            krama={krama}
            onKramaChange={(krama) => updateJournal({ krama })}
            currency={currency}
            passenger={passenger}
            onPassengerChange={(passenger) => updateJournal({ passenger })}
            stampedIds={stampedIds}
            onClearStamps={() => updateJournal({ stampedIds: [] })}
            ticketIds={ticketIds}
            onTicketIdsChange={(ticketIds) => updateJournal({ ticketIds })}
            onToggleTicketStop={toggleTicketStop}
            appearance={appearance}
            onAppearanceChange={(changes) => setAppearance((current) => ({ ...current, ...changes }))}
            copiedKey={copiedKey}
            copyText={copyText}
            flashToast={flashToast}
          />
        )}
      </main>

      <Colophon theme={theme} />

      {selectedNote && (
        <FieldNoteDialog
          note={selectedNote}
          theme={theme}
          seasonKey={season}
          krama={krama}
          currency={currency}
          stamped={stampedIds.includes(selectedNote.id)}
          inTicket={ticketIds.includes(selectedNote.id)}
          animateStamp={stampAnimation?.id === selectedNote.id}
          copiedKey={copiedKey}
          copyText={copyText}
          onClose={() => setSelectedNoteId(null)}
          onToggleStamp={toggleStamp}
          onToggleTicketStop={toggleTicketStop}
        />
      )}

      {toast && (
        <div
          role="status"
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 border-2 border-[#141413] px-4 py-2 text-xs font-bold tracking-wider uppercase shadow-[4px_4px_0_#141413] no-print"
          style={{ backgroundColor: '#141413', color: theme.paper }}
        >
          {toast}
        </div>
      )}
    </div>
  );
}
