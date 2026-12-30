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

export default function NoteRatings({ note, theme }) {
  return (
    <>
      <VibeMeter label="CROWD" value={note.crowd} color={theme.accent} />
      <VibeMeter label="SHADE" value={note.shade} color={theme.secondary} />
      <VibeMeter label="WALK" value={note.walk} color="#141413" />
    </>
  );
}
