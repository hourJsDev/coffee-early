export default function Colophon({ theme }) {
  return (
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
  );
}
