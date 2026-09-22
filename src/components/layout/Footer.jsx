import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/[0.06]">
      <div className="px-6 md:px-10 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <p className="text-white/45 text-[13px]">
            &copy; {new Date().getFullYear()} Summit Building Wash Technologies
          </p>
          <div className="hidden sm:flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link to="/discover" className="text-white/45 text-[13px] hover:text-white/60 transition-colors">Discover</Link>
            <Link to="/machines" className="text-white/45 text-[13px] hover:text-white/60 transition-colors">Machines</Link>
            <Link to="/history" className="text-white/45 text-[13px] hover:text-white/60 transition-colors">Our Story</Link>
            <Link to="/contact" className="text-white/45 text-[13px] hover:text-white/60 transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
