import { useEffect, useState } from 'react';
import { KRAMAS } from '../theme.js';

const STORAGE_KEY = 'pp0630_zine_v1';

function readJournal() {
  let saved;
  try {
    saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    // Storage may be unavailable or contain invalid JSON.
  }

  return {
    season: saved?.season === 'MONSOON' ? 'MONSOON' : 'DRY',
    krama: Object.hasOwn(KRAMAS, saved?.krama) ? saved.krama : 'red',
    currency: saved?.currency === 'USD' ? 'USD' : 'KHR',
    stampedIds: Array.isArray(saved?.stampedIds) ? saved.stampedIds : ['01'],
    ticketIds: Array.isArray(saved?.ticketIds) ? saved.ticketIds : ['01', '02', '04'],
    checkedRituals: Array.isArray(saved?.checkedRituals) ? saved.checkedRituals : ['r1'],
    passenger: typeof saved?.passenger === 'string' ? saved.passenger : 'WALKER',
  };
}

export default function useJournal() {
  const [journal, setJournal] = useState(readJournal);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(journal));
    } catch {
      // Keep the journal usable when browser storage is unavailable.
    }
  }, [journal]);

  return [journal, setJournal];
}
