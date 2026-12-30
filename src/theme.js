export const SEASONS = {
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

export const KRAMAS = {
  red: {
    id: 'red',
    name: 'RED',
    khmer: 'ក្រហម',
    css: `
      repeating-linear-gradient(0deg, rgba(184,48,37,0.88) 0px, rgba(184,48,37,0.88) 12px, rgba(247,242,231,0.92) 12px, rgba(247,242,231,0.92) 24px),
      repeating-linear-gradient(90deg, rgba(184,48,37,0.62) 0px, rgba(184,48,37,0.62) 12px, rgba(247,242,231,0.22) 12px, rgba(247,242,231,0.22) 24px)
    `
  },
  indigo: {
    id: 'indigo',
    name: 'INDIGO',
    khmer: 'ខៀវ',
    css: `
      repeating-linear-gradient(0deg, rgba(29,68,104,0.88) 0px, rgba(29,68,104,0.88) 12px, rgba(244,246,247,0.92) 12px, rgba(244,246,247,0.92) 24px),
      repeating-linear-gradient(90deg, rgba(29,68,104,0.62) 0px, rgba(29,68,104,0.62) 12px, rgba(244,246,247,0.22) 12px, rgba(244,246,247,0.22) 24px)
    `
  },
  ochre: {
    id: 'ochre',
    name: 'OCHRE',
    khmer: 'លឿង',
    css: `
      repeating-linear-gradient(0deg, rgba(209,154,36,0.88) 0px, rgba(209,154,36,0.88) 12px, rgba(34,33,30,0.85) 12px, rgba(34,33,30,0.85) 24px),
      repeating-linear-gradient(90deg, rgba(209,154,36,0.55) 0px, rgba(209,154,36,0.55) 12px, rgba(240,234,218,0.28) 12px, rgba(240,234,218,0.28) 24px)
    `
  }
};
