import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  Printer,
  Copy,
  Check,
  X,
  RotateCcw,
  ArrowRight,
  Search,
  Stamp,
  Ticket,
  CloudRain,
  Sun,
  LayoutGrid,
  List,
  Plus
} from 'lucide-react';

// ============================================================================
// STORAGE & CONSTANTS
// ============================================================================

const STORAGE_KEY = 'pp0630_zine_v1';
const KHR_PER_USD = 4050;

const SEASONS = {
  DRY: {
    id: 'DRY',
    label: 'DRY SEASON',
    short: 'DRY',
    bg: '#F0ECE1',
    paper: '#F9F7F1',
    ink: '#141413',
    muted: '#57534E',
    accent: '#C93B2B', // Sign-Painter Vermilion
    secondary: '#D99B26', // Sun-bleached Ochre
    bannerCaption: 'DRY SEASON: Dust, bright sky, iced milk coffee by 6:45 AM.',
    rainNote: 'Dry spell: carry water, park on the shaded side of the tarp.'
  },
  MONSOON: {
    id: 'MONSOON',
    label: 'MONSOON',
    short: 'MONSOON',
    bg: '#E4E8EB',
    paper: '#F5F7F8',
    ink: '#141413',
    muted: '#475569',
    accent: '#1C4B6E', // Monsoon Indigo
    secondary: '#2C6B4F', // Banana-Leaf Green
    bannerCaption: 'MONSOON: Wet tiles, sudden thunder, hot kuy teav.',
    rainNote: 'Rainy-day backup: duck inside Psar Thmei dome until the squall clears.'
  }
};

// Authentic woven cotton check patterns built with intersecting CSS gradients
const KRAMAS = {
  red: {
    id: 'red',
    name: 'RED',
    khmer: 'ក្រហម',
    accentHex: '#B83025',
    css: `
      repeating-linear-gradient(0deg, rgba(184,48,37,0.88) 0px, rgba(184,48,37,0.88) 12px, rgba(247,242,231,0.92) 12px, rgba(247,242,231,0.92) 24px),
      repeating-linear-gradient(90deg, rgba(184,48,37,0.62) 0px, rgba(184,48,37,0.62) 12px, rgba(247,242,231,0.22) 12px, rgba(247,242,231,0.22) 24px)
    `
  },
  indigo: {
    id: 'indigo',
    name: 'INDIGO',
    khmer: 'ខៀវ',
    accentHex: '#1D4468',
    css: `
      repeating-linear-gradient(0deg, rgba(29,68,104,0.88) 0px, rgba(29,68,104,0.88) 12px, rgba(244,246,247,0.92) 12px, rgba(244,246,247,0.92) 24px),
      repeating-linear-gradient(90deg, rgba(29,68,104,0.62) 0px, rgba(29,68,104,0.62) 12px, rgba(244,246,247,0.22) 12px, rgba(244,246,247,0.22) 24px)
    `
  },
  ochre: {
    id: 'ochre',
    name: 'OCHRE',
    khmer: 'លឿង',
    accentHex: '#B8841E',
    css: `
      repeating-linear-gradient(0deg, rgba(209,154,36,0.88) 0px, rgba(209,154,36,0.88) 12px, rgba(34,33,30,0.85) 12px, rgba(34,33,30,0.85) 24px),
      repeating-linear-gradient(90deg, rgba(209,154,36,0.55) 0px, rgba(209,154,36,0.55) 12px, rgba(240,234,218,0.28) 12px, rgba(240,234,218,0.28) 24px)
    `
  }
};

const ROLL_CALL_RITUALS = [
  { id: 'r1', text: 'Grab a plastic stool & iced milk coffee' },
  { id: 'r2', text: 'Order bai sach chrouk before 9 AM' },
  { id: 'r3', text: 'Walk past peeling ochre shophouses' },
  { id: 'r4', text: 'Catch river breeze at Chaktomuk' }
];

const CORNER_PHRASES = [
  {
    khmer: 'អរគុណច្រើនបង',
    rom: 'Orkun chraen bong',
    meaning: 'Thank you very much (older sibling / vendor)',
    nuance: 'Polite, warm, works at every coffee cart and noodle stall.'
  },
  {
    khmer: 'សុំផ្អែមតិច',
    rom: 'Som pha-em tech',
    meaning: 'Less sweet, please',
    nuance: 'Essential if you still want to taste the robusta over condensed milk.'
  },
  {
    khmer: 'គិតលុយផង',
    rom: 'Ket luy phong',
    meaning: 'The bill, please',
    nuance: 'Raise a small hand, say it casually — no need to shout.'
  },
  {
    khmer: 'ទៅត្រង់បន្តិច',
    rom: 'Tov trong bantech',
    meaning: 'Go straight a little',
    nuance: 'Classic tuk-tuk / PassApp direction when pointing past a corner.'
  }
];

const FIELD_NOTES = [
  {
    id: '01',
    name: 'Bai Sach Chrouk Cart',
    khmer: 'បាយសាច់ជ្រូក',
    city: 'PHNOM PENH',
    category: 'FOOD',
    bestHour: '06:00–09:00',
    minKhr: 5000,
    maxKhr: 8000,
    priceLabel: '~5,000–8,000៛',
    crowd: 4,
    shade: 2,
    walk: 5,
    orderKh: 'បាយសាច់ជ្រូកមួយចាន',
    orderRom: 'Bai sach chrouk muoy chan',
    note: 'Thinly sliced pork grilled over hot coals with jasmine rice, pickled radish, and a free tiny cup of broth. By 9:15 AM the good carts are already packing up.',
    dryTip: 'Sit on the shaded side of the tarp — morning sun hits fast.',
    monsoonTip: 'Take it wrapped in foam/banana paper if rain is rolling in.'
  },
  {
    id: '02',
    name: 'Plastic-Stool Sock Coffee',
    khmer: 'កាហ្វេទឹកដោះគោទឹកកក',
    city: 'PHNOM PENH',
    category: 'COFFEE',
    bestHour: '06:30–10:30',
    minKhr: 3500,
    maxKhr: 6000,
    priceLabel: '~3,500–6,000៛',
    crowd: 3,
    shade: 3,
    walk: 5,
    orderKh: 'កាហ្វេទឹកដោះគោទឹកកក ផ្អែមតិច',
    orderRom: 'Kafe teuk dos ko teuk kork, pha-em tech',
    note: 'Strong robusta strained through a cloth sock, poured over sweet condensed milk and crushed ice. Low plastic stool, zero Wi-Fi, maximum people-watching.',
    dryTip: 'Ask for extra ice if you are walking right after.',
    monsoonTip: 'Best soundtrack in town: rain drumming on a corrugated awning.'
  },
  {
    id: '03',
    name: 'Psar Thmei (Central Market) Dome',
    khmer: 'ផ្សារធំថ្មី',
    city: 'PHNOM PENH',
    category: 'ARCHITECTURE',
    bestHour: '07:30–11:00',
    minKhr: 0,
    maxKhr: 0,
    priceLabel: 'Free entry',
    crowd: 5,
    shade: 4,
    walk: 4,
    orderKh: 'សុំមើលបន្តិច',
    orderRom: 'Som meul bantech',
    note: 'Art Deco yellow dome designed to pull hot air up and out through louvered vents. Walk to the dead center and look straight up before browsing the outer wings.',
    dryTip: 'Outer fruit stalls are noticeably cooler right after opening.',
    monsoonTip: 'Dry indoor maze — ideal shelter when a sudden downpour hits.'
  },
  {
    id: '04',
    name: 'Chaktomuk Conference Hall',
    khmer: 'សាលសន្និសីទចតុមុខ',
    city: 'PHNOM PENH',
    category: 'ARCHITECTURE',
    bestHour: '16:30–18:30',
    minKhr: 0,
    maxKhr: 0,
    priceLabel: 'Free (exterior)',
    crowd: 2,
    shade: 3,
    walk: 5,
    orderKh: 'នៅមុខសាលចតុមុខ',
    orderRom: 'Nov muk sal Chaktomuk',
    note: "One of Vann Molyvann's icons, shaped like a fan unfolding toward the river confluence. The roof geometry throws razor-sharp shadows in late afternoon light.",
    dryTip: 'Bring water and walk the concrete promenade right afterward.',
    monsoonTip: 'Storm clouds behind the white concrete roof make unreal photos.'
  },
  {
    id: '05',
    name: 'Num Banh Chok Basket',
    khmer: 'នំបញ្ចុក',
    city: 'SIEM REAP',
    category: 'FOOD',
    bestHour: '06:30–09:30',
    minKhr: 4000,
    maxKhr: 7000,
    priceLabel: '~4,000–7,000៛',
    crowd: 3,
    shade: 3,
    walk: 4,
    orderKh: 'នំបញ្ចុកសម្លខ្មែរមួយ',
    orderRom: 'Num banh chok samlor khmer muoy',
    note: 'Fresh fermented rice noodles drowned in green fish-herb gravy, banana blossom, cucumber, and long beans. Crisp, herbal, and surprisingly light before a hot day.',
    dryTip: 'Eat early while the herbs are freshly snapped and crunchy.',
    monsoonTip: 'Ask for extra chili paste when the morning air feels damp.'
  },
  {
    id: '06',
    name: 'Kuy Teav Steam Bowl',
    khmer: 'គុយទាវ',
    city: 'PHNOM PENH',
    category: 'FOOD',
    bestHour: '06:00–10:00',
    minKhr: 8000,
    maxKhr: 12000,
    priceLabel: '~8,000–12,000៛',
    crowd: 4,
    shade: 4,
    walk: 4,
    orderKh: 'គុយទាវសាច់ជ្រូកចិញ្ច្រាំ',
    orderRom: 'Kuy teav sach chrouk chenh-chram',
    note: 'Clear pork-bone broth loaded with rice noodles, bean sprouts, lime, and garlic oil. Watch the lime squeeze — half the table does it differently.',
    dryTip: 'Grab a seat near the oscillating fan; the steam is serious.',
    monsoonTip: 'Top-tier rainy morning cure. Order an extra plate of herbs.'
  },
  {
    id: '07',
    name: 'Kampot Riverfront & Old Bridge',
    khmer: 'ស្ពានចាស់កំពត',
    city: 'KAMPOT',
    category: 'STREET',
    bestHour: '17:00–18:30',
    minKhr: 0,
    maxKhr: 0,
    priceLabel: 'Free',
    crowd: 2,
    shade: 2,
    walk: 5,
    orderKh: 'ដើរលេងតាមមាត់ទឹក',
    orderRom: 'Deur leng tam moat teuk',
    note: 'Low-slung French-era steel bridge facing the wide river and mountain silhouette. Time slows noticeably once the afternoon scooters thin out.',
    dryTip: 'Pink-orange skies stick around past 6 PM.',
    monsoonTip: 'Mist clings low over the peaks — bring a light shell.'
  },
  {
    id: '08',
    name: 'Kampot Pepper Terrace Loop',
    khmer: 'ចំការម្រេចកំពត',
    city: 'KAMPOT',
    category: 'STREET',
    bestHour: '08:00–11:30',
    minKhr: 0,
    maxKhr: 20000,
    priceLabel: 'Free–~20,000៛',
    crowd: 2,
    shade: 2,
    walk: 3,
    orderKh: 'ម្រេចកំពត',
    orderRom: 'Mrech Kampot',
    note: 'Rows of tall black-pepper poles climbing red clay soil outside town. Green, black, red, and white peppercorns all come from the same vine at different stages.',
    dryTip: 'Red dirt dust clings to white sneakers — wear dark shoes.',
    monsoonTip: 'Check road traction on unpaved turns after heavy rain.'
  },
  {
    id: '09',
    name: 'Colonial Shophouse Corner Alleys',
    khmer: 'ផ្ទះល្វែងសម័យបារាំង',
    city: 'BATTAMBANG',
    category: 'ARCHITECTURE',
    bestHour: '07:00–10:00',
    minKhr: 0,
    maxKhr: 0,
    priceLabel: 'Free',
    crowd: 2,
    shade: 4,
    walk: 5,
    orderKh: 'អរគុណច្រើនបង',
    orderRom: 'Orkun chraen bong',
    note: 'Peeling ochre stucco, wooden louvered shutters, and faded hand-painted Khmer signboards stacked side by side along quiet downtown blocks.',
    dryTip: 'Sharp diagonal sunlight hits the shutters best before 9:30 AM.',
    monsoonTip: 'Wet pavement reflects the faded yellow paint beautifully.'
  },
  {
    id: '10',
    name: 'Olympic Stadium Concrete Steps',
    khmer: 'ពហុកីឡដ្ឋានជាតិអូឡាំពិក',
    city: 'PHNOM PENH',
    category: 'ARCHITECTURE',
    bestHour: '16:30–18:30',
    minKhr: 0,
    maxKhr: 0,
    priceLabel: 'Free',
    crowd: 4,
    shade: 2,
    walk: 5,
    orderKh: 'ហាត់ប្រាណពេលល្ងាច',
    orderRom: 'Hat pran pel l-ngeach',
    note: "Terraced modernist concrete surrounded by water basins, doubling every evening as Phnom Penh's biggest open-air gym and group aerobics floor.",
    dryTip: 'Go after 5 PM when the concrete radiates less heat.',
    monsoonTip: 'Puddles mirror the stadium ramps like an old film still.'
  }
];

const CITIES = ['ALL', 'PHNOM PENH', 'KAMPOT', 'BATTAMBANG', 'SIEM REAP'];
const CATEGORIES = ['ALL', 'FOOD', 'COFFEE', 'ARCHITECTURE', 'STREET'];

const ROUTE_PRESETS = [
  { id: 'dawn', label: 'Dawn Loop', ids: ['01', '02', '06'] },
  { id: 'concrete', label: 'Concrete Walk', ids: ['03', '04', '10'] },
  { id: 'provincial', label: 'Kampot + BB', ids: ['07', '08', '09'] }
];

// Helper to format price in KHR or approximate USD
function formatEntryPrice(entry, currency) {
  if (entry.maxKhr === 0) return entry.priceLabel;
  if (currency === 'KHR') return entry.priceLabel;
  const minUsd = (entry.minKhr / KHR_PER_USD).toFixed(2);
  const maxUsd = (entry.maxKhr / KHR_PER_USD).toFixed(2);
  if (entry.minKhr === 0) return `Free–~$${maxUsd}`;
  return `~$${minUsd}–$${maxUsd}`;
}

// Deterministic serial number for the printable ticket
function makeSerial(passenger, ids) {
  const seed = `${passenger || 'WALKER'}-${ids.join('')}-0630`;
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 9000;
  }
  return `KH-26-${String(hash + 1000)}`;
}

// Load saved state safely from localStorage
function loadPersistedState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

// Square-tick vibe meter (■ / □)
function VibeMeter({ label, value, color }) {
  return (
    <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
      <span className="tracking-wider opacity-75">{label}</span>
      <div className="flex gap-[3px]" aria-label={`${label} ${value} out of 5`}>
        {[1, 2, 3, 4, 5].map(n => (
          <span
            key={n}
            className="inline-block w-2.5 h-2.5 border border-[#141413]"
            style={{ backgroundColor: n <= value ? color : 'transparent' }}
          />
        ))}
      </div>
    </div>
  );
}

// Pure-CSS vertical barcode strip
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

// ============================================================================
// MAIN APPLICATION
// ============================================================================

export default function Home() {
  const persisted = useMemo(() => loadPersistedState(), []);

  const [page, setPage] = useState('front'); // 'front' | 'index' | 'ticket'
  const [seasonKey, setSeasonKey] = useState(persisted?.season === 'MONSOON' ? 'MONSOON' : 'DRY');
  const [kramaKey, setKramaKey] = useState(KRAMAS[persisted?.krama] ? persisted.krama : 'red');
  const [currency, setCurrency] = useState(persisted?.currency === 'USD' ? 'USD' : 'KHR');
  const [stampedIds, setStampedIds] = useState(Array.isArray(persisted?.stampedIds) ? persisted.stampedIds : ['01']);
  const [ticketIds, setTicketIds] = useState(Array.isArray(persisted?.ticketIds) ? persisted.ticketIds : ['01', '02', '04']);
  const [checkedRituals, setCheckedRituals] = useState(Array.isArray(persisted?.checkedRituals) ? persisted.checkedRituals : ['r1']);
  const [passenger, setPassenger] = useState(typeof persisted?.passenger === 'string' ? persisted.passenger : 'WALKER');

  // Index filters & UI states
  const [search, setSearch] = useState('');
  const [cityFilter, setCityFilter] = useState('ALL');
  const [catFilter, setCatFilter] = useState('ALL');
  const [stampedOnly, setStampedOnly] = useState(false);
  const [viewMode, setViewMode] = useState('ledger'); // 'ledger' | 'cards'
  const [selectedNoteId, setSelectedNoteId] = useState(null);
  const [stampAnimId, setStampAnimId] = useState(null);

  // Phrase & ticket helpers
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [copiedKey, setCopiedKey] = useState(null);
  const [showRainBackup, setShowRainBackup] = useState(true);
  const [showBarcode, setShowBarcode] = useState(true);
  const [toastMsg, setToastMsg] = useState('');

  // Live ticking Cambodia clock (Asia/Phnom_Penh, UTC+7)
  const [clockText, setClockText] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Phnom_Penh',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false
        }).format(now);
        setClockText(formatted);
      } catch {
        setClockText('06:30:00');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  // Persist user state
  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          season: seasonKey,
          krama: kramaKey,
          currency,
          stampedIds,
          ticketIds,
          checkedRituals,
          passenger
        })
      );
    } catch {
      // Ignore storage quota or sandbox errors
    }
  }, [seasonKey, kramaKey, currency, stampedIds, ticketIds, checkedRituals, passenger]);

  // ESC closes modal
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedNoteId(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const flashToast = useCallback((msg) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? '' : prev));
    }, 2200);
  }, []);

  const copyText = useCallback(
    async (text, key) => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
        }
      } catch {
        // Fallback still gives user visual confirmation
      }
      setCopiedKey(key);
      flashToast('COPIED TO CLIPBOARD');
      setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1500);
    },
    [flashToast]
  );

  const toggleStamp = useCallback((id) => {
    setStampedIds((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        return prev.filter((x) => x !== id);
      }
      setStampAnimId(id);
      setTimeout(() => setStampAnimId(null), 500);
      return [...prev, id];
    });
  }, []);

  const toggleTicketStop = useCallback((id) => {
    setTicketIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);

  const toggleRitual = useCallback((id) => {
    setCheckedRituals((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);

  const openNoteFromAnywhere = useCallback((id) => {
    setSelectedNoteId(id);
  }, []);

  const theme = SEASONS[seasonKey];
  const krama = KRAMAS[kramaKey];
  const selectedNote = FIELD_NOTES.find(n => n.id === selectedNoteId) || null;
  const activePhrase = CORNER_PHRASES[phraseIdx];

  const filteredNotes = useMemo(() => {
    const q = search.trim().toLowerCase();
    return FIELD_NOTES.filter(n => {
      if (cityFilter !== 'ALL' && n.city !== cityFilter) return false;
      if (catFilter !== 'ALL' && n.category !== catFilter) return false;
      if (stampedOnly && !stampedIds.includes(n.id)) return false;
      if (!q) return true;
      return (
        n.name.toLowerCase().includes(q) ||
        n.khmer.includes(q) ||
        n.city.toLowerCase().includes(q) ||
        n.category.toLowerCase().includes(q) ||
        n.note.toLowerCase().includes(q)
      );
    });
  }, [search, cityFilter, catFilter, stampedOnly, stampedIds]);

  const ticketEntries = useMemo(
    () => FIELD_NOTES.filter(n => ticketIds.includes(n.id)),
    [ticketIds]
  );

  const ticketTotals = useMemo(() => {
    return ticketEntries.reduce(
      (acc, n) => ({
        minKhr: acc.minKhr + n.minKhr,
        maxKhr: acc.maxKhr + n.maxKhr
      }),
      { minKhr: 0, maxKhr: 0 }
    );
  }, [ticketEntries]);

  const serial = useMemo(() => makeSerial(passenger, ticketIds), [passenger, ticketIds]);

  const featuredCutouts = useMemo(
    () => ['01', '04', '09'].map((id) => FIELD_NOTES.find(n => n.id === id)).filter(Boolean),
    []
  );

  const handleCopyTicket = () => {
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
  };

  return (
    <div
      className="min-h-screen transition-colors duration-300 relative"
      style={{
        backgroundColor: theme.bg,
        color: theme.ink,
        fontFamily: "'IBM Plex Mono', monospace"
      }}
    >
      {/* GLOBAL FONTS, GRAIN, MARQUEE, STAMP & PRINT STYLES */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=IBM+Plex+Mono:wght@400;500;600;700&family=Kantumruy+Pro:wght@400;600;700&display=swap');

        .font-display {
          font-family: 'Archivo Black', sans-serif;
          letter-spacing: -0.03em;
        }
        .font-khmer {
          font-family: 'Kantumruy Pro', sans-serif;
          line-height: 1.6;
        }
        .font-mono-zine {
          font-family: 'IBM Plex Mono', monospace;
        }

        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 34s linear infinite;
        }
        .marquee-wrap:hover .animate-marquee {
          animation-play-state: paused;
        }

        @keyframes stampSlam {
          0% {
            transform: scale(1.85) rotate(-14deg);
            opacity: 0;
          }
          65% {
            transform: scale(0.95) rotate(-5deg);
            opacity: 1;
          }
          100% {
            transform: scale(1) rotate(-6deg);
            opacity: 1;
          }
        }
        .animate-stamp {
          animation: stampSlam 0.34s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        .paper-grain {
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E");
          opacity: 0.04;
        }

        @media print {
          body * {
            visibility: hidden !important;
          }
          .printable-ticket, .printable-ticket * {
            visibility: visible !important;
          }
          .printable-ticket {
            position: fixed !important;
            left: 50% !important;
            top: 24px !important;
            transform: translateX(-50%) !important;
            width: 92% !important;
            max-width: 680px !important;
            box-shadow: none !important;
            border: 2px solid #141413 !important;
            background: #FFFFFF !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      {/* Matte newsprint grain overlay */}
      <div className="paper-grain fixed inset-0 pointer-events-none z-50" aria-hidden="true" />

      {/* ====================================================================
          PERSISTENT MASTHEAD CHROME
      ==================================================================== */}
      <header
        className="sticky top-0 z-30 border-b-2 border-[#141413] no-print"
        style={{ backgroundColor: theme.paper }}
      >
        <div className="max-w-[1380px] mx-auto px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
          {/* Left: Stamp box + issue meta */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setPage('front')}
              className="bg-[#141413] text-[#F9F7F1] px-2.5 py-1 font-display text-lg sm:text-xl leading-none tracking-tight hover:opacity-90 transition-opacity cursor-pointer"
            >
              06:30
            </button>
            <div className="hidden sm:flex flex-col leading-tight">
              <span className="text-[10px] font-bold tracking-widest">ISSUE 04 · KH</span>
              <span className="font-khmer text-[11px] opacity-80 leading-normal">ម៉ោង ៦:៣០</span>
            </div>
          </div>

          {/* Center: 3 folder-style page tabs */}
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
                  onClick={() => setPage(tab.id)}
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

          {/* Right: Live clock, Season toggle, Stamped counter */}
          <div className="flex items-center gap-2">
            <div className="hidden lg:flex items-center gap-1.5 border border-[#141413] px-2 py-1 text-[11px] font-medium">
              <span
                className="inline-block w-1.5 h-1.5"
                style={{ backgroundColor: theme.accent }}
              />
              <span>{clockText || '06:30:00'}</span>
              <span className="opacity-60">UTC+7</span>
            </div>

            <button
              onClick={() => setSeasonKey((s) => (s === 'DRY' ? 'MONSOON' : 'DRY'))}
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
              onClick={() => {
                setStampedOnly(true);
                setPage('index');
              }}
              className="border border-[#141413] px-2 py-1 text-[10px] sm:text-[11px] font-bold tracking-wider hover:bg-[#141413] hover:text-[#F9F7F1] transition-colors cursor-pointer"
              title="View stamped field notes"
            >
              STAMPED {stampedIds.length}/10
            </button>
          </div>
        </div>
      </header>

      {/* ====================================================================
          MAIN CONTENT ROUTER
      ==================================================================== */}
      <main className="max-w-[1380px] mx-auto">
        {/* ------------------------------------------------------------------
            PAGE 1: 01 FRONT
        ------------------------------------------------------------------ */}
        {page === 'front' && (
          <div>
            <section className="grid grid-cols-1 lg:grid-cols-12 border-b-2 border-[#141413]">
              {/* Left 8 Columns: Broadsheet Cover */}
              <div className="lg:col-span-8 p-5 sm:p-8 lg:p-10 border-b-2 lg:border-b-0 lg:border-r border-[#141413]">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="text-[11px] font-bold tracking-[0.18em] uppercase opacity-80">
                    FIELD ZINE / CAMBODIA / NO AI GLOSS
                  </span>
                  <span className="text-[11px] font-bold border border-[#141413] px-2 py-0.5">
                    {clockText ? `PP ${clockText}` : 'UTC+7'}
                  </span>
                </div>

                {/* Stacked brutalist English + Khmer headline */}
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

                {/* Woven Krama Graphic Poster Block */}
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

                {/* 3 Tactile Krama Swatch Toggle Buttons */}
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-bold tracking-widest uppercase mr-1 opacity-75">
                    KRAMA WEAVE:
                  </span>
                  {Object.values(KRAMAS).map((sw) => {
                    const active = kramaKey === sw.id;
                    return (
                      <button
                        key={sw.id}
                        onClick={() => setKramaKey(sw.id)}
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

                {/* Short punchy 2-sentence intro */}
                <p className="mt-6 max-w-2xl text-sm sm:text-[15px] leading-relaxed font-medium">
                  A tiny hand-built index about Cambodia before the rush: plastic stools, poured concrete domes, street breakfasts that cost less than bottled sunscreen, and the quiet hour after rain. No sponsored lists, no travel-brochure adjectives.
                </p>

                {/* Primary CTAs */}
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    onClick={() => {
                      setStampedOnly(false);
                      setPage('index');
                    }}
                    className="flex items-center gap-2 border-2 border-[#141413] px-5 py-3 text-xs font-bold tracking-wider uppercase shadow-[4px_4px_0_#141413] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#141413] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer"
                    style={{ backgroundColor: theme.accent, color: '#F9F7F1' }}
                  >
                    <span>OPEN THE INDEX (10)</span>
                    <ArrowRight size={15} />
                  </button>
                  <button
                    onClick={() => setPage('ticket')}
                    className="flex items-center gap-2 border-2 border-[#141413] px-5 py-3 text-xs font-bold tracking-wider uppercase shadow-[4px_4px_0_#141413] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#141413] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer"
                    style={{ backgroundColor: theme.paper, color: '#141413' }}
                  >
                    <Ticket size={15} />
                    <span>PRINT A TICKET</span>
                  </button>
                </div>
              </div>

              {/* Right 4 Columns: Roll Call + Heard on the Corner */}
              <div className="lg:col-span-4 flex flex-col">
                {/* 06:30 ROLL CALL */}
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
                            onClick={() => toggleRitual(r.id)}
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

                {/* HEARD ON THE CORNER */}
                <div className="p-5 sm:p-6" style={{ backgroundColor: theme.paper }}>
                  <div className="flex items-center justify-between border-b-2 border-[#141413] pb-2 mb-4">
                    <h2 className="text-xs font-bold tracking-[0.16em] uppercase">
                      HEARD ON THE CORNER
                    </h2>
                    <span className="text-[10px] font-bold opacity-70">
                      0{phraseIdx + 1}/0{CORNER_PHRASES.length}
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
                        onClick={() => setPhraseIdx((i) => (i + 1) % CORNER_PHRASES.length)}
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

            {/* Full-width Scrolling Marquee Ticker */}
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

            {/* Compact 3-Column Featured Cutouts */}
            <section className="grid grid-cols-1 md:grid-cols-3 border-b-2 border-[#141413]">
              {featuredCutouts.map((entry, idx) => (
                <button
                  key={entry.id}
                  onClick={() => openNoteFromAnywhere(entry.id)}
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
        )}

        {/* ------------------------------------------------------------------
            PAGE 2: 02 INDEX
        ------------------------------------------------------------------ */}
        {page === 'index' && (
          <section className="p-4 sm:p-6 lg:p-8 border-b-2 border-[#141413]">
            {/* Index Toolbar */}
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
                    onClick={() => setCurrency((c) => (c === 'KHR' ? 'USD' : 'KHR'))}
                    className="border-2 border-[#141413] px-2.5 py-1 text-xs font-bold cursor-pointer hover:bg-[#141413] hover:text-[#F9F7F1] transition-colors"
                    style={{ backgroundColor: theme.paper }}
                  >
                    {currency === 'KHR' ? '៛ KHR' : '~USD'}
                  </button>
                  <div className="flex border-2 border-[#141413]">
                    <button
                      onClick={() => setViewMode('ledger')}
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
                      onClick={() => setViewMode('cards')}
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

              {/* Search + Filters */}
              <div className="flex flex-col lg:flex-row gap-3 lg:items-center justify-between">
                <div className="relative max-w-sm w-full">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-60" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search English, ខ្មែរ, city, notes..."
                    className="w-full border-2 border-[#141413] pl-9 pr-3 py-1.5 text-xs focus:outline-none focus:shadow-[3px_3px_0_#141413]"
                    style={{ backgroundColor: theme.paper }}
                  />
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    onClick={() => setStampedOnly((s) => !s)}
                    className="border-2 border-[#141413] px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase cursor-pointer mr-1"
                    style={{
                      backgroundColor: stampedOnly ? theme.accent : theme.paper,
                      color: stampedOnly ? '#F9F7F1' : '#141413'
                    }}
                  >
                    STAMPED ONLY ({stampedIds.length})
                  </button>
                  {(search || cityFilter !== 'ALL' || catFilter !== 'ALL' || stampedOnly) && (
                    <button
                      onClick={() => {
                        setSearch('');
                        setCityFilter('ALL');
                        setCatFilter('ALL');
                        setStampedOnly(false);
                      }}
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
                      onClick={() => setCityFilter(c)}
                      className="border border-[#141413] px-2 py-0.5 cursor-pointer"
                      style={{
                        backgroundColor: cityFilter === c ? '#141413' : 'transparent',
                        color: cityFilter === c ? theme.paper : '#141413'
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
                      onClick={() => setCatFilter(c)}
                      className="border border-[#141413] px-2 py-0.5 cursor-pointer"
                      style={{
                        backgroundColor: catFilter === c ? theme.accent : 'transparent',
                        color: catFilter === c ? '#F9F7F1' : '#141413'
                      }}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Empty State */}
            {filteredNotes.length === 0 ? (
              <div className="py-16 text-center border-2 border-dashed border-[#141413] mt-6">
                <p className="font-display text-2xl">NO ENTRIES MATCH.</p>
                <p className="text-xs mt-2 opacity-75">Try clearing a city, type, or stamped filter.</p>
              </div>
            ) : viewMode === 'ledger' ? (
              /* LEDGER TABLE VIEW */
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
                          onClick={() => setSelectedNoteId(entry.id)}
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
              /* ZINE CLIPPING CARDS VIEW */
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
                {filteredNotes.map((entry) => {
                  const isStamped = stampedIds.includes(entry.id);
                  return (
                    <article
                      key={entry.id}
                      onClick={() => setSelectedNoteId(entry.id)}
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
                          <VibeMeter label="CROWD" value={entry.crowd} color={theme.accent} />
                          <VibeMeter label="SHADE" value={entry.shade} color={theme.secondary} />
                          <VibeMeter label="WALK" value={entry.walk} color="#141413" />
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
        )}

        {/* ------------------------------------------------------------------
            PAGE 3: 03 TICKET
        ------------------------------------------------------------------ */}
        {page === 'ticket' && (
          <section className="grid grid-cols-1 lg:grid-cols-12 border-b-2 border-[#141413]">
            {/* Left 5 Columns: Controls Panel */}
            <div className="lg:col-span-5 p-5 sm:p-7 border-b-2 lg:border-b-0 lg:border-r border-[#141413] no-print space-y-6">
              <div>
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase opacity-70">
                  TRIP TICKET PRINTER
                </span>
                <h1 className="font-display text-3xl sm:text-4xl leading-none mt-1">
                  BUILD A PASS
                </h1>
              </div>

              {/* Passenger / Handle */}
              <div>
                <label className="block text-[11px] font-bold tracking-wider uppercase mb-1.5">
                  PASSENGER / HANDLE
                </label>
                <input
                  type="text"
                  value={passenger}
                  onChange={(e) => setPassenger(e.target.value.toUpperCase())}
                  maxLength={24}
                  placeholder="WALKER"
                  className="w-full border-2 border-[#141413] px-3 py-2 text-sm font-bold tracking-wider focus:outline-none focus:shadow-[3px_3px_0_#141413]"
                  style={{ backgroundColor: theme.paper }}
                />
              </div>

              {/* Quick Route Presets */}
              <div>
                <span className="block text-[11px] font-bold tracking-wider uppercase mb-2">
                  QUICK ROUTE PRESETS
                </span>
                <div className="flex flex-wrap gap-2">
                  {ROUTE_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      onClick={() => {
                        setTicketIds(preset.ids);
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
                      setTicketIds(stampedIds);
                      flashToast('LOADED YOUR STAMPED STOPS');
                    }}
                    className="border border-[#141413] px-2.5 py-1.5 text-[11px] font-bold cursor-pointer"
                    style={{ backgroundColor: theme.accent, color: '#F9F7F1' }}
                  >
                    My Stamped ({stampedIds.length})
                  </button>
                </div>
              </div>

              {/* Pick Stops */}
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
                            onChange={() => toggleTicketStop(entry.id)}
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

              {/* Appearance Toggles */}
              <div className="space-y-3">
                <div>
                  <span className="block text-[11px] font-bold tracking-wider uppercase mb-2">
                    KRAMA STRIP (GLOBAL)
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {Object.values(KRAMAS).map((sw) => (
                      <button
                        key={sw.id}
                        onClick={() => setKramaKey(sw.id)}
                        className="flex items-center gap-1.5 border border-[#141413] px-2 py-1 text-[10px] font-bold cursor-pointer"
                        style={{
                          backgroundColor: kramaKey === sw.id ? '#141413' : theme.paper,
                          color: kramaKey === sw.id ? theme.paper : '#141413'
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
                    onChange={(e) => setShowRainBackup(e.target.checked)}
                    className="accent-[#141413]"
                  />
                  <span>Include rainy-day backup note</span>
                </label>

                <label className="flex items-center gap-2 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showBarcode}
                    onChange={(e) => setShowBarcode(e.target.checked)}
                    className="accent-[#141413]"
                  />
                  <span>Show barcode & serial</span>
                </label>
              </div>

              {/* Actions */}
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
                    setStampedIds([]);
                    flashToast('STAMPS CLEARED');
                  }}
                  className="w-full flex items-center justify-center gap-1.5 border border-[#141413] px-3 py-2 text-[11px] font-bold hover:bg-[#141413] hover:text-[#F9F7F1] transition-colors cursor-pointer"
                >
                  <RotateCcw size={12} />
                  <span>RESET STAMPS</span>
                </button>
              </div>
            </div>

            {/* Right 7 Columns: Live Tear-Off Ticket Preview */}
            <div className="lg:col-span-7 p-5 sm:p-8 lg:p-10 flex items-start justify-center">
              <div
                className="printable-ticket w-full max-w-2xl border-2 border-[#141413] shadow-[6px_6px_0_#141413] relative"
                style={{ backgroundColor: '#F9F7F1', color: '#141413' }}
              >
                {/* Top woven Krama cloth banner */}
                <div className="h-5 w-full border-b-2 border-[#141413]" style={{ backgroundImage: krama.css }} />

                {/* Ticket Header */}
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

                {/* Perforated Tear Line with Semicircular Side Notches */}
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

                {/* Route Rows */}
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

                  {/* Dashed Subtotal */}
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

                  {/* Optional Rainy-day backup */}
                  {showRainBackup && (
                    <div className="mt-4 border border-[#141413] p-2.5 text-[11px] bg-[#141413]/5">
                      <span className="font-bold">WEATHER NOTE: </span>
                      <span>{theme.rainNote}</span>
                    </div>
                  )}

                  {/* Bottom Barcode & Stamp Seal */}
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
          </section>
        )}
      </main>

      {/* ====================================================================
          COLOPHON FOOTER BAR
      ==================================================================== */}
      <footer
        className="max-w-[1380px] mx-auto border-x-0 border-b-2 border-[#141413] no-print"
        style={{ backgroundColor: theme.paper }}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 text-xs">
          <div className="p-4 sm:p-5 border-b md:border-b-0 md:border-r border-[#141413]">
            <div className="text-[10px] font-bold tracking-widest uppercase opacity-60 mb-1">
              STACK
            </div>
            <div className="font-medium">
              React · Tailwind CSS · LocalStorage · Print CSS
            </div>
          </div>
          <div className="p-4 sm:p-5 border-b md:border-b-0 md:border-r border-[#141413]">
            <div className="text-[10px] font-bold tracking-widest uppercase opacity-60 mb-1">
              TYPEFACES
            </div>
            <div className="font-medium">
              Archivo Black · IBM Plex Mono · Kantumruy Pro
            </div>
          </div>
          <div className="p-4 sm:p-5">
            <div className="text-[10px] font-bold tracking-widest uppercase opacity-60 mb-1">
              NOTE
            </div>
            <div className="font-medium">
              Single-person homework build (Dec 2026). Hand-tuned, zero glossy templates.
            </div>
          </div>
        </div>
      </footer>

      {/* ====================================================================
          ARCHIVAL INDEX CARD MODAL
      ==================================================================== */}
      {selectedNote && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-[#141413]/70 no-print"
          onClick={() => setSelectedNoteId(null)}
        >
          <div
            className="w-full max-w-xl max-h-[90vh] overflow-y-auto border-2 border-[#141413] shadow-[8px_8px_0_#141413] relative"
            style={{ backgroundColor: theme.paper }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Krama cloth strip */}
            <div className="h-4 w-full border-b-2 border-[#141413]" style={{ backgroundImage: krama.css }} />

            {/* Modal Header */}
            <div className="p-5 border-b border-[#141413] flex items-start justify-between gap-3 relative">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold tracking-wider">
                  <span className="bg-[#141413] text-[#F9F7F1] px-1.5 py-0.5">
                    NO. {selectedNote.id}
                  </span>
                  <span className="border border-[#141413] px-1.5 py-0.5">{selectedNote.city}</span>
                  <span className="border border-[#141413] px-1.5 py-0.5">{selectedNote.category}</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl leading-tight mt-2">
                  {selectedNote.name}
                </h2>
                <div className="font-khmer text-base font-semibold mt-1" style={{ color: theme.accent }}>
                  {selectedNote.khmer}
                </div>
              </div>

              {/* Animated rubber-stamp overlay when visited */}
              {stampedIds.includes(selectedNote.id) && (
                <div
                  key={stampAnimId === selectedNote.id ? 'anim' : 'static'}
                  className={`pointer-events-none absolute right-14 top-6 border-[3px] px-2.5 py-1 text-xs font-bold tracking-[0.2em] uppercase ${
                    stampAnimId === selectedNote.id ? 'animate-stamp' : 'transform -rotate-6'
                  }`}
                  style={{ borderColor: theme.accent, color: theme.accent, backgroundColor: theme.paper }}
                >
                  VISITED
                </div>
              )}

              <button
                onClick={() => setSelectedNoteId(null)}
                className="border-2 border-[#141413] p-1 hover:bg-[#141413] hover:text-[#F9F7F1] transition-colors cursor-pointer shrink-0"
                aria-label="Close card"
              >
                <X size={16} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 space-y-5">
              {/* Hour + Price row */}
              <div className="grid grid-cols-2 border border-[#141413] text-xs">
                <div className="p-3 border-r border-[#141413]">
                  <div className="text-[10px] opacity-65">BEST HOUR</div>
                  <div className="font-bold mt-0.5">{selectedNote.bestHour}</div>
                </div>
                <div className="p-3">
                  <div className="text-[10px] opacity-65">APPROX. COST</div>
                  <div className="font-bold mt-0.5">
                    {formatEntryPrice(selectedNote, currency)}
                  </div>
                </div>
              </div>

              {/* 3-Block Vibe Meter */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-y border-dashed border-[#141413] py-3">
                <VibeMeter label="CROWD" value={selectedNote.crowd} color={theme.accent} />
                <VibeMeter label="SHADE" value={selectedNote.shade} color={theme.secondary} />
                <VibeMeter label="WALK" value={selectedNote.walk} color="#141413" />
              </div>

              {/* Field Note + Dynamic Season Tip */}
              <div>
                <div className="text-[10px] font-bold tracking-widest uppercase opacity-65 mb-1">
                  FIELD NOTE
                </div>
                <p className="text-xs sm:text-sm leading-relaxed">{selectedNote.note}</p>

                <div
                  className="mt-3 p-3 border-l-4 text-xs leading-relaxed"
                  style={{ borderColor: theme.accent, backgroundColor: theme.bg }}
                >
                  <span className="font-bold">
                    {seasonKey === 'DRY' ? 'DRY TIP: ' : 'MONSOON TIP: '}
                  </span>
                  <span>
                    {seasonKey === 'DRY' ? selectedNote.dryTip : selectedNote.monsoonTip}
                  </span>
                </div>
              </div>

              {/* How to Say It strip */}
              <div className="border border-[#141413] p-3 flex flex-wrap items-center justify-between gap-2" style={{ backgroundColor: theme.bg }}>
                <div>
                  <div className="text-[10px] font-bold tracking-widest uppercase opacity-65">
                    HOW TO SAY IT
                  </div>
                  <div className="font-khmer text-base font-bold mt-0.5">
                    {selectedNote.orderKh}
                  </div>
                  <div className="text-[11px] opacity-80">{selectedNote.orderRom}</div>
                </div>
                <button
                  onClick={() =>
                    copyText(`${selectedNote.orderKh} (${selectedNote.orderRom})`, `modal-${selectedNote.id}`)
                  }
                  className="flex items-center gap-1 border border-[#141413] px-2.5 py-1.5 text-[11px] font-bold bg-[#141413] text-[#F9F7F1] cursor-pointer"
                >
                  {copiedKey === `modal-${selectedNote.id}` ? <Check size={12} /> : <Copy size={12} />}
                  <span>{copiedKey === `modal-${selectedNote.id}` ? 'COPIED' : 'COPY'}</span>
                </button>
              </div>

              {/* Physical Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <button
                  onClick={() => toggleStamp(selectedNote.id)}
                  className="flex-1 flex items-center justify-center gap-2 border-2 border-[#141413] px-4 py-3 text-xs font-bold shadow-[3px_3px_0_#141413] cursor-pointer"
                  style={{
                    backgroundColor: stampedIds.includes(selectedNote.id) ? '#141413' : theme.accent,
                    color: '#F9F7F1'
                  }}
                >
                  <Stamp size={15} />
                  <span className="font-khmer leading-none">
                    {stampedIds.includes(selectedNote.id) ? 'STAMPED · ទៅរួចហើយ' : 'STAMP IT / ទៅរួចហើយ'}
                  </span>
                </button>

                <button
                  onClick={() => toggleTicketStop(selectedNote.id)}
                  className="flex-1 flex items-center justify-center gap-2 border-2 border-[#141413] px-4 py-3 text-xs font-bold shadow-[3px_3px_0_#141413] cursor-pointer"
                  style={{
                    backgroundColor: ticketIds.includes(selectedNote.id) ? theme.secondary : theme.paper,
                    color: '#141413'
                  }}
                >
                  {ticketIds.includes(selectedNote.id) ? <Check size={15} /> : <Plus size={15} />}
                  <span>
                    {ticketIds.includes(selectedNote.id) ? 'IN TICKET ✓' : '+ ADD TO TICKET'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Subtle Bottom Toast */}
      {toastMsg && (
        <div
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 border-2 border-[#141413] px-4 py-2 text-xs font-bold tracking-wider uppercase shadow-[4px_4px_0_#141413] no-print"
          style={{ backgroundColor: '#141413', color: theme.paper }}
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}
