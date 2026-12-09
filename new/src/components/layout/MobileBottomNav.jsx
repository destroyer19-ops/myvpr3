import { NavLink } from 'react-router-dom';
import { Home, Compass, Flame, User, Play, LogIn } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function MobileBottomNav() {
  const { isAuthenticated } = useAuth();
  const homePath = isAuthenticated ? '/dashboard' : '/';

  return (
    <nav
      aria-label="Mobile navigation"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 dark:bg-[#070913]/95 backdrop-blur-2xl border-t border-gray-200/80 dark:border-white/[0.08] shadow-[0_-8px_30px_rgba(0,0,0,0.12)] dark:shadow-[0_-8px_30px_rgba(0,0,0,0.45)] pb-safe"
    >
      <div className="flex items-center justify-around h-16 px-2 max-w-lg mx-auto">
        <BottomNavItem to={homePath} label="Home" icon={Home} end />
        <BottomNavItem to="/videos" label="Explore" icon={Compass} />

        {/* Elevated Live Broadcast Button */}
        <NavLink
          to="/live-tv"
          className="flex flex-col items-center justify-center -mt-5 group focus:outline-none"
        >
          {({ isActive }) => (
            <>
              <div
                className={`relative w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#e11d48] to-[#f43f5e] text-white flex items-center justify-center shadow-lg shadow-rose-600/40 transition-transform group-hover:scale-105 active:scale-95 ${
                  isActive ? 'ring-2 ring-[#f5b942] ring-offset-2 ring-offset-white dark:ring-offset-[#070913]' : ''
                }`}
              >
                <Play className="w-5 h-5 fill-white translate-x-0.5" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#f5b942] border-2 border-white dark:border-[#070913] animate-pulse" />
              </div>
              <span
                className={`text-[10px] font-bold tracking-wide uppercase mt-1 ${
                  isActive ? 'text-[#5b3ee4] dark:text-[#f5b942]' : 'text-gray-700 dark:text-slate-300'
                }`}
              >
                Live
              </span>
            </>
          )}
        </NavLink>

        <BottomNavItem to="/crusades" label="Crusades" icon={Flame} />
        {isAuthenticated ? (
          <BottomNavItem to="/profile" label="Profile" icon={User} />
        ) : (
          <BottomNavItem to="/login" label="Sign In" icon={LogIn} />
        )}
      </div>
    </nav>
  );
}

function BottomNavItem({ to, label, icon: Icon, end = false }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `flex flex-col items-center justify-center gap-1 w-14 h-full transition-colors duration-150 ${
          isActive
            ? 'text-[#5b3ee4] dark:text-[#f5b942]'
            : 'text-gray-500 dark:text-slate-400 hover:text-gray-950 dark:hover:text-white'
        }`
      }
    >
      {({ isActive }) => (
        <>
          <Icon className={`w-5 h-5 transition-transform ${isActive ? 'stroke-[2.4px] scale-105' : 'stroke-[1.8px]'}`} />
          <span className={`text-[10px] tracking-tight ${isActive ? 'font-bold text-[#5b3ee4] dark:text-[#f5b942]' : 'font-medium'}`}>
            {label}
          </span>
        </>
      )}
    </NavLink>
  );
}
