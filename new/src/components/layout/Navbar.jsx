import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import {
  Menu, X, Search, User, LogOut,
  MonitorPlay, Compass, Flame, Play, Home, Radio,
  Sun, Moon, Heart, Gift, Sparkles
} from 'lucide-react';

export default function Navbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { toggleTheme, isDark } = useTheme();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const profileRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    function handler(e) {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileDropdownOpen(false);
      }
    }
    if (profileDropdownOpen) document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [profileDropdownOpen]);

  const handleLogout = async () => {
    setProfileDropdownOpen(false);
    setMobileMenuOpen(false);
    await logout();
    navigate('/');
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/videos?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
    }
  };

  const navLinkClass = ({ isActive }) =>
    `px-3.5 py-1.5 rounded-full text-sm transition-all duration-150 ${
      isActive
        ? 'bg-white/10 text-[#f5b942] font-semibold shadow-2xs'
        : 'text-slate-600 dark:text-slate-300 hover:text-gray-950 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/[0.06] font-medium'
    }`;

  const homePath = isAuthenticated ? '/dashboard' : '/';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/90 dark:bg-[#070913]/90 backdrop-blur-2xl border-b border-gray-200/80 dark:border-white/[0.08] shadow-[0_8px_30px_rgba(0,0,0,0.18)]'
            : 'bg-white/75 dark:bg-[#070913]/75 backdrop-blur-xl border-b border-gray-200/50 dark:border-white/[0.05]'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20 gap-3">
            {/* Brand Logo */}
            <Link to={homePath} className="flex items-center group shrink-0" aria-label="Virtual Praise Room">
              <img
                src="/logo.png"
                alt="Virtual Praise Room"
                className="h-8 sm:h-9 w-auto shrink-0 transition-transform duration-200 group-hover:scale-105"
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
              />
            </Link>

            {/* Centered Desktop Navigation */}
            <nav aria-label="Primary" className="hidden lg:flex items-center gap-1 bg-gray-100/80 dark:bg-white/[0.04] border border-gray-200/70 dark:border-white/[0.07] rounded-full px-1.5 py-1">
              <NavLink to={homePath} end className={navLinkClass}>Home</NavLink>
              <NavLink to="/live-tv" className={navLinkClass}>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#e11d48] animate-pulse" />
                  Live TV
                </span>
              </NavLink>
              <NavLink to="/videos" className={navLinkClass}>Explore</NavLink>
              <NavLink to="/crusades" className={navLinkClass}>Crusades</NavLink>
              <NavLink to="/dashboard/streaming" className={navLinkClass}>Studio</NavLink>
              <NavLink to="/give" className={navLinkClass}>Give</NavLink>
            </nav>

            {/* Right Utility Cluster */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Desktop Search */}
              <form onSubmit={handleSearchSubmit} className="hidden xl:flex relative group">
                <Search className="h-4 w-4 text-slate-400 group-focus-within:text-[#f5b942] transition-colors absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search teachings..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-52 focus:w-64 pl-9 pr-4 py-2 bg-gray-100 dark:bg-white/[0.06] border border-transparent dark:border-white/[0.08] focus:border-[#6344e7] dark:focus:border-[#f5b942]/60 rounded-full text-xs sm:text-sm text-gray-900 dark:text-white placeholder-slate-400 transition-all outline-none"
                />
              </form>

              {/* Search Toggle (Mobile / Tablet / Laptop) */}
              <button
                type="button"
                onClick={() => setSearchOpen(!searchOpen)}
                className="xl:hidden w-11 h-11 sm:w-10 sm:h-10 rounded-full bg-gray-100 dark:bg-white/[0.06] border border-transparent dark:border-white/[0.08] flex items-center justify-center text-gray-700 dark:text-slate-300 hover:text-gray-950 dark:hover:text-white transition-colors"
                aria-label="Search"
              >
                <Search className="w-4 h-4" />
              </button>

              {/* Theme Toggle */}
              <button
                type="button"
                onClick={toggleTheme}
                className="w-11 h-11 sm:w-10 sm:h-10 rounded-full bg-gray-100 dark:bg-white/[0.06] border border-transparent dark:border-white/[0.08] text-gray-700 dark:text-[#f5b942] flex items-center justify-center hover:bg-gray-200 dark:hover:bg-white/[0.12] transition-colors outline-none"
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              {isAuthenticated ? (
                <div className="flex items-center gap-2.5">
                  <Link
                    to="/subscribe"
                    className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 bg-[#f5b942] hover:bg-[#ffd166] text-[#070913] text-xs font-bold rounded-full transition-all shadow-md shadow-amber-500/20 active:scale-95"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Go Premium
                  </Link>

                  {/* Profile Dropdown */}
                  <div className="relative" ref={profileRef}>
                    <button
                      onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                      className="w-11 h-11 sm:w-10 sm:h-10 rounded-full bg-gradient-to-tr from-[#6344e7] to-[#7c5cff] text-white font-bold text-sm flex items-center justify-center shadow-md shadow-indigo-500/25 ring-2 ring-white/10 hover:ring-[#f5b942]/60 transition-all outline-none"
                      title={user?.name || user?.username || 'Account'}
                    >
                      {(user?.name || user?.username || 'D')[0].toUpperCase()}
                    </button>

                    {profileDropdownOpen && (
                      <div className="absolute right-0 mt-3 w-64 bg-white dark:bg-[#0f1426]/95 backdrop-blur-2xl border border-gray-200 dark:border-white/10 rounded-2xl shadow-2xl py-2.5 z-50">
                        <div className="px-4 py-3 border-b border-gray-100 dark:border-white/[0.08] mb-1.5">
                          <p className="font-semibold text-sm text-gray-900 dark:text-white truncate">{user?.name || user?.username}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">{user?.email || 'Member Account'}</p>
                        </div>

                        <Link to="/profile" onClick={() => setProfileDropdownOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-gray-700 dark:text-slate-300 hover:text-black dark:hover:text-white hover:bg-gray-50 dark:hover:bg-white/[0.06] transition-colors">
                          <User className="w-4 h-4 opacity-70" /> Profile &amp; Settings
                        </Link>
                        <Link to="/subscribe" onClick={() => setProfileDropdownOpen(false)} className="sm:hidden flex items-center gap-3 px-4 py-2.5 text-sm font-semibold text-[#f5b942] hover:bg-white/[0.06] transition-colors">
                          <Sparkles className="w-4 h-4" /> Go Premium
                        </Link>
                        {isAdmin && (
                          <Link to="/admin" onClick={() => setProfileDropdownOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-gray-700 dark:text-slate-300 hover:text-black dark:hover:text-white hover:bg-gray-50 dark:hover:bg-white/[0.06] transition-colors">
                            <MonitorPlay className="w-4 h-4 opacity-70" /> Admin Console
                          </Link>
                        )}
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors mt-1"
                        >
                          <LogOut className="w-4 h-4 opacity-75" /> Sign Out
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Link
                    to="/login"
                    className="hidden sm:inline-flex px-4 py-2 text-xs sm:text-sm font-semibold text-gray-700 dark:text-slate-200 hover:text-black dark:hover:text-white transition-colors"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/live-tv"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#f5b942] hover:bg-[#ffd166] text-[#070913] text-xs sm:text-sm font-bold rounded-full transition-all shadow-md shadow-amber-500/20 active:scale-95 shrink-0"
                  >
                    <Play className="w-3.5 h-3.5 fill-[#070913]" />
                    Watch Live
                  </Link>
                </div>
              )}

              {/* Mobile Menu Toggle */}
              <button
                className="lg:hidden w-11 h-11 rounded-full bg-gray-100 dark:bg-white/[0.06] border border-transparent dark:border-white/[0.08] flex items-center justify-center text-gray-700 dark:text-slate-200 hover:bg-gray-200 dark:hover:bg-white/[0.12] transition-colors"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation menu"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Expandable Search Bar */}
          {searchOpen && (
            <div className="xl:hidden py-3 border-t border-gray-200/70 dark:border-white/[0.08]">
              <form onSubmit={handleSearchSubmit} className="relative">
                <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search teachings, services, and programs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-100 dark:bg-white/[0.06] border border-transparent dark:border-white/10 rounded-full text-sm text-gray-900 dark:text-white placeholder-slate-400 outline-none focus:border-[#f5b942]/60"
                />
              </form>
            </div>
          )}
        </div>
      </header>

      {/* Mobile Slide-Out Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="absolute right-0 top-0 bottom-0 w-[85%] max-w-sm bg-white dark:bg-[#0b0f1f] text-gray-950 dark:text-white border-l border-white/[0.08] shadow-2xl flex flex-col">
            <div className="flex items-center justify-between p-5 border-b border-gray-100 dark:border-white/[0.08]">
              <span className="font-display font-bold text-lg">Menu</span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 bg-gray-100 dark:bg-white/[0.08] rounded-full text-gray-600 dark:text-slate-300"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 overflow-y-auto flex-1 space-y-2 pb-28">
              <Link
                to="/live-tv"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#e11d48] to-[#f43f5e] text-white font-bold text-sm shadow-lg shadow-rose-600/25 mb-4"
              >
                <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                Watch Live TV Now
              </Link>

              <MobileNavLink to={homePath} end onClick={() => setMobileMenuOpen(false)} icon={Home}>Home</MobileNavLink>
              <MobileNavLink to="/videos" onClick={() => setMobileMenuOpen(false)} icon={Compass}>Explore Library</MobileNavLink>
              <MobileNavLink to="/crusades" onClick={() => setMobileMenuOpen(false)} icon={Flame}>Digital Crusades</MobileNavLink>
              <MobileNavLink to="/dashboard/streaming" onClick={() => setMobileMenuOpen(false)} icon={Radio}>Broadcast Studio</MobileNavLink>
              <MobileNavLink to="/testimonies" onClick={() => setMobileMenuOpen(false)} icon={Heart}>Testimonies</MobileNavLink>
              <MobileNavLink to="/give" onClick={() => setMobileMenuOpen(false)} icon={Gift}>Give &amp; Partner</MobileNavLink>

              <div className="h-px bg-gray-100 dark:bg-white/[0.08] my-3" />

              {isAuthenticated ? (
                <>
                  <MobileNavLink to="/profile" onClick={() => setMobileMenuOpen(false)} icon={User}>Profile Settings</MobileNavLink>
                  {isAdmin && (
                    <MobileNavLink to="/admin" onClick={() => setMobileMenuOpen(false)} icon={MonitorPlay}>Admin Console</MobileNavLink>
                  )}
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-3.5 mt-2 text-left font-semibold text-rose-500 bg-rose-500/10 rounded-2xl"
                  >
                    <LogOut className="w-5 h-5" /> Sign Out
                  </button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-2.5 pt-2">
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-center py-3 font-semibold bg-gray-100 dark:bg-white/[0.08] text-gray-900 dark:text-white rounded-2xl text-sm"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-center py-3 font-bold bg-[#f5b942] text-[#070913] rounded-2xl text-sm"
                  >
                    Join Free
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function MobileNavLink({ to, onClick, children, icon: Icon, end = false }) {
  return (
    <NavLink
      to={to}
      end={end}
      onClick={onClick}
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-2xl font-semibold text-sm transition-all ${
          isActive
            ? 'bg-indigo-50 dark:bg-[#f5b942]/15 text-[#5b3ee4] dark:text-[#f5b942]'
            : 'text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-white/[0.06]'
        }`
      }
    >
      {Icon && <Icon className="w-5 h-5 opacity-75" />}
      {children}
    </NavLink>
  );
}
