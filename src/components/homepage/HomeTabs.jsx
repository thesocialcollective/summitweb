import { Link } from 'react-router-dom';

const tabs = [
  { to: '/discover', label: 'Discover' },
  { to: '/machines', label: 'Machines' },
  { to: '/history', label: 'Our Story' },
  { to: '/contact', label: 'Contact' },
];

// Per-tab padding so edge tabs' hover fill reaches the viewport edges
// (mobile = 2 cols: 0,2 touch left edge / 1,3 touch right edge; desktop = 4 cols: 0 left / 3 right)
const edgePadding = [
  'pl-6 md:pl-10 pr-5',
  'pl-5 pr-6 md:pr-5',
  'pl-6 md:pl-5 pr-5',
  'pl-5 pr-6 md:pr-10',
];

export default function HomeTabs() {
  return (
    <section className="relative bg-[#050505] border-b border-white/[0.05] hidden sm:block">
      <div className="grid grid-cols-2 md:grid-cols-4">
        {tabs.map((tab, i) => (
          <Link
            key={tab.to}
            to={tab.to}
            className={`group flex items-center justify-between py-6 hover:bg-white/[0.04] transition-colors ${edgePadding[i]} ${
              i > 0 ? 'md:border-l md:border-white/[0.05]' : ''
            } ${i % 2 === 1 ? 'border-l border-white/[0.05] md:border-l' : ''} ${
              i > 1 ? 'border-t border-white/[0.05] md:border-t-0' : ''
            }`}
          >
            <span className="text-white/50 text-[13px] font-light tracking-wide group-hover:text-white transition-colors">
              {tab.label}
            </span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-white/20 group-hover:text-white/60 group-hover:translate-x-1 transition-all"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        ))}
      </div>
    </section>
  );
}
