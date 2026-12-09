import { Link } from 'react-router-dom';
import { Radio, Tv, Video, Flame, Heart, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-[#05070f] text-slate-300 border-t border-white/[0.07] mt-auto">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/[0.07]">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <img
                src="/logo.png"
                alt="Virtual Praise Room"
                className="h-9 w-auto object-contain"
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
              />
              <div>
                <span className="font-display font-bold text-lg text-white tracking-tight block leading-none">
                  Virtual Praise Room
                </span>
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#f5b942] font-semibold mt-1 block">
                  Global Worship &amp; Broadcast
                </span>
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              A 24/7 digital sanctuary for unbroken praise, live ministry broadcasts, on-demand teachings, and global digital crusades.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/live-tv"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#e11d48]/15 border border-[#e11d48]/40 text-rose-300 hover:bg-[#e11d48] hover:text-white text-xs font-semibold transition-all"
              >
                <span className="w-2 h-2 rounded-full bg-[#e11d48] animate-pulse" />
                Watch Live TV
              </Link>
              <Link
                to="/salvation"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-slate-200 text-xs font-semibold transition-all"
              >
                <Heart className="w-3.5 h-3.5 text-[#f5b942]" />
                Give Your Life to Christ
              </Link>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400 mb-4">
                Watch &amp; Listen
              </h4>
              <ul className="space-y-2.5">
                <li><Link to="/live-tv" className="text-slate-300 hover:text-[#f5b942] transition-colors inline-flex items-center gap-1.5"><Tv className="w-3.5 h-3.5 opacity-60" /> Live TV</Link></li>
                <li><Link to="/videos" className="text-slate-300 hover:text-[#f5b942] transition-colors inline-flex items-center gap-1.5"><Video className="w-3.5 h-3.5 opacity-60" /> Video Library</Link></li>
                <li><Link to="/crusades" className="text-slate-300 hover:text-[#f5b942] transition-colors inline-flex items-center gap-1.5"><Flame className="w-3.5 h-3.5 opacity-60" /> Digital Crusades</Link></li>
                <li><Link to="/testimonies" className="text-slate-300 hover:text-[#f5b942] transition-colors">Testimonies</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400 mb-4">
                Creators &amp; Churches
              </h4>
              <ul className="space-y-2.5">
                <li><Link to="/dashboard/streaming" className="text-slate-300 hover:text-[#f5b942] transition-colors inline-flex items-center gap-1.5"><Radio className="w-3.5 h-3.5 opacity-60" /> Broadcast Studio</Link></li>
                <li><Link to="/dashboard/streaming/plans" className="text-slate-300 hover:text-[#f5b942] transition-colors">Studio Plans</Link></li>
                <li><Link to="/register" className="text-slate-300 hover:text-[#f5b942] transition-colors inline-flex items-center gap-1">Create Account <ArrowUpRight className="w-3 h-3 opacity-60" /></Link></li>
                <li><Link to="/login" className="text-slate-300 hover:text-[#f5b942] transition-colors">Sign In</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400 mb-4">
                Ministry
              </h4>
              <ul className="space-y-2.5">
                <li><Link to="/give" className="text-slate-300 hover:text-[#f5b942] transition-colors">Give &amp; Partner</Link></li>
                <li><Link to="/about" className="text-slate-300 hover:text-[#f5b942] transition-colors">About MyVPR</Link></li>
                <li><Link to="/contact" className="text-slate-300 hover:text-[#f5b942] transition-colors">Contact &amp; Help</Link></li>
                <li><Link to="/salvation" className="text-slate-300 hover:text-[#f5b942] transition-colors">Prayer of Salvation</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Virtual Praise Room (MyVPR). All rights reserved.</p>
          <p className="text-slate-500">Built for unbroken global worship &amp; evangelism.</p>
        </div>
      </div>
    </footer>
  );
}
