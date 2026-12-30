import { CloudRain, Sun } from 'lucide-react';
import PhnomPenhClock from './PhnomPenhClock.jsx';

export default function Masthead({ page, onNavigate, theme, seasonKey, onToggleSeason, stampedCount, onViewStamped }) {
  return (
    <header
      className="sticky top-0 z-30 border-b-2 border-[#141413] no-print"
      style={{ backgroundColor: theme.paper }}
    >
      <div className="max-w-[1380px] mx-auto px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => onNavigate('front')}
            className="bg-[#141413] text-[#F9F7F1] px-2.5 py-1 font-display text-lg sm:text-xl leading-none tracking-tight hover:opacity-90 transition-opacity cursor-pointer"
          >
            06:30
          </button>
          <div className="hidden sm:flex flex-col leading-tight">
            <span className="text-[10px] font-bold tracking-widest">ISSUE 04 · KH</span>
            <span className="font-khmer text-[11px] opacity-80 leading-normal">ម៉ោង ៦:៣០</span>
          </div>
        </div>

        <nav className="flex items-center border-2 border-[#141413]" aria-label="Primary">
          {[
            { id: 'front', label: '01 FRONT' },
            { id: 'index', label: '02 INDEX' },
            { id: 'ticket', label: '03 TICKET' }
          ].map((tab, i) => {
            const active = page === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onNavigate(tab.id)}
                className={`px-2.5 sm:px-4 py-1.5 text-[11px] sm:text-xs font-bold tracking-wider transition-colors cursor-pointer ${
                  i > 0 ? 'border-l-2 border-[#141413]' : ''
                }`}
                style={{
                  backgroundColor: active ? '#141413' : 'transparent',
                  color: active ? theme.paper : '#141413'
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden lg:flex items-center gap-1.5 border border-[#141413] px-2 py-1 text-[11px] font-medium">
            <span
              className="inline-block w-1.5 h-1.5"
              style={{ backgroundColor: theme.accent }}
            />
            <PhnomPenhClock />
            <span className="opacity-60">UTC+7</span>
          </div>

          <button
            onClick={onToggleSeason}
            className="flex items-center gap-1 border-2 border-[#141413] px-2 py-1 text-[10px] sm:text-[11px] font-bold tracking-wider hover:shadow-[2px_2px_0_#141413] transition-all cursor-pointer"
            style={{
              backgroundColor: seasonKey === 'DRY' ? theme.secondary : theme.accent,
              color: seasonKey === 'DRY' ? '#141413' : '#F5F7F8'
            }}
            title="Switch DRY / MONSOON edition"
          >
            {seasonKey === 'DRY' ? <Sun size={12} /> : <CloudRain size={12} />}
            <span>{theme.short}</span>
          </button>

          <button
            onClick={onViewStamped}
            className="border border-[#141413] px-2 py-1 text-[10px] sm:text-[11px] font-bold tracking-wider hover:bg-[#141413] hover:text-[#F9F7F1] transition-colors cursor-pointer"
            title="View stamped field notes"
          >
            STAMPED {stampedCount}/10
          </button>
        </div>
      </div>
    </header>
  );
}
