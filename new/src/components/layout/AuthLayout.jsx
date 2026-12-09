import { Link } from 'react-router-dom';

/**
 * AuthLayout — centered card layout used by Register, Forgot Password, Reset Password.
 */
export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="min-h-dvh bg-[var(--bg-canvas)] text-[var(--text-main)] flex flex-col items-center justify-center px-4 py-12 relative overflow-x-clip">
      {/* Ambient background glows */}
      <div className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#6344e7]/15 rounded-full blur-[120px]" />
      <div className="pointer-events-none absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#f5b942]/10 rounded-full blur-[120px]" />

      {/* Logo */}
      <Link to="/" className="mb-6 z-10 group" aria-label="Virtual Praise Room Home">
        <img src="/logo.png" alt="Virtual Praise Room" className="h-10 w-auto mx-auto group-hover:scale-105 transition-transform" />
      </Link>

      {/* Card */}
      <div className="w-full max-w-md bg-white dark:bg-[#11162b] rounded-3xl shadow-2xl border border-gray-200 dark:border-white/10 overflow-hidden relative z-10">
        {/* Header */}
        <div className="px-7 sm:px-8 pt-8 pb-6 text-center">
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-gray-950 dark:text-white tracking-tight">{title}</h1>
          {subtitle && <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>}
        </div>

        {/* Divider */}
        <div className="h-px bg-gray-100 dark:bg-white/[0.08]" />

        {/* Form body */}
        <div className="px-7 sm:px-8 py-7">
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <>
            <div className="h-px bg-gray-100 dark:bg-white/[0.08]" />
            <div className="px-7 sm:px-8 py-5 text-center text-sm text-slate-500 dark:text-slate-400">
              {footer}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
