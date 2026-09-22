export default function TopBar({ title, onMenuToggle }) {
  const today = new Date().toLocaleDateString('en-NZ', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="h-[72px] bg-[#0a0a0a] border-b border-white/[0.06] flex items-center justify-between px-6 md:px-8">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuToggle}
          className="lg:hidden p-2 text-white/40 hover:text-white hover:bg-white/[0.04] rounded-lg transition-all"
          aria-label="Toggle menu"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </button>
        <h1 className="text-base md:text-lg font-extralight text-white tracking-[-0.02em]">{title}</h1>
      </div>
      <span className="text-[12px] font-extralight text-white/30 hidden sm:block">{today}</span>
    </div>
  );
}
