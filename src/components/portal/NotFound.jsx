import { Link } from 'react-router-dom';
import Seo from '../common/Seo';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-6">
      {/* Without this the 404 inherited the homepage's title and canonical, so
          every mistyped URL looked to a crawler like another copy of the
          homepage. */}
      <Seo
        title="Page not found"
        description="The page you were looking for is not here."
        noindex
      />
      <div className="text-center">
        <h1 className="text-7xl font-extralight text-white tracking-[-0.04em] mb-4">404</h1>
        <p className="text-white/30 text-[15px] font-light mb-10">Page not found</p>
        <Link
          to="/"
          className="inline-block bg-white text-black font-normal px-7 py-3 rounded-lg text-[14px] hover:bg-white/90 transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
