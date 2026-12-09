import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { userApi } from '@/services/api';
import { FormField, Input, Button, Alert } from '@/components/ui/FormElements';
import { User, Shield, Activity, Crown, Settings, LogOut, Heart, Bookmark, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ProfilePage() {
  const { user, refreshUser, logout } = useAuth();
  const [username, setUsername] = useState(user?.username || '');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  useEffect(() => {
    if (user?.username) {
      setUsername(user.username);
    }
  }, [user]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });
    
    if (username === user?.username) return;
    
    if (!username.trim() || !/^[a-zA-Z0-9_]+$/.test(username)) {
      setStatus({ type: 'error', message: 'Username can only contain letters, numbers, and underscores.' });
      return;
    }

    setLoading(true);
    try {
      const res = await userApi.updateUsername({ username: username.trim() });
      if (res.success) {
        setStatus({ type: 'success', message: 'Username updated successfully!' });
        await refreshUser();
      } else {
        setStatus({ type: 'error', message: res.message || 'Failed to update username.' });
      }
    } catch (err) {
      setStatus({ type: 'error', message: 'Unable to connect. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">

      {/* Header Profile Section */}
      <div className="bg-white dark:bg-[#11162b] rounded-3xl p-6 sm:p-10 border border-gray-200 dark:border-white/[0.08] flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-8 mb-8">
        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-tr from-[#6344e7] to-[#f5b942] text-white flex items-center justify-center font-bold text-3xl sm:text-4xl shadow-lg shrink-0 relative">
          {(user?.name || user?.username || 'U')[0].toUpperCase()}
          {user?.isSubscribed && (
            <div className="absolute -bottom-1 bg-[#f5b942] text-[#070913] px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-xs">
              ★ Premium
            </div>
          )}
        </div>

        <div className="text-center md:text-left flex-1">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-gray-950 dark:text-white mb-1 tracking-tight">
            {user?.name || 'User Account'}
          </h1>
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 mb-6 font-medium">
            @{user?.username || 'username'}
          </p>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
            <button
              onClick={logout}
              className="px-5 py-2.5 rounded-full border border-gray-200 dark:border-white/10 font-semibold text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-white/[0.06] transition-colors flex items-center gap-2 text-sm cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
            {user?.is_admin && (
              <Link
                to="/admin"
                className="px-5 py-2.5 rounded-full bg-[#f5b942] hover:bg-[#ffd166] text-[#070913] font-bold transition-colors flex items-center gap-2 text-sm"
              >
                <Shield className="w-4 h-4" />
                Admin Panel
              </Link>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-start">
        <div className="lg:col-span-2 space-y-6">
          <section className="bg-white dark:bg-[#11162b] rounded-3xl p-6 sm:p-8 border border-gray-200 dark:border-white/[0.08]">
            <h2 className="font-display text-xl font-bold text-gray-950 dark:text-white mb-5 flex items-center gap-2.5">
              <Settings className="w-5 h-5 text-[#f5b942]" />
              Account Settings
            </h2>

            {status.message && (
              <Alert type={status.type} className="mb-5">
                {status.message}
              </Alert>
            )}

            <form onSubmit={handleUpdate} className="max-w-md space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Username</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Your unique username"
                  className="w-full px-4 py-3 rounded-2xl bg-gray-50 dark:bg-white/[0.05] border border-gray-200 dark:border-white/10 text-gray-950 dark:text-white text-sm outline-none focus:border-[#f5b942] transition-all"
                />
                <p className="text-xs text-slate-400 mt-1.5">
                  Used for your public stream link, chat reactions, and event invitations.
                </p>
              </div>

              <button
                type="submit"
                disabled={username === user?.username || loading}
                className="bg-[#f5b942] hover:bg-[#ffd166] text-[#070913] px-7 py-3 rounded-full font-bold text-sm transition-all shadow-lg shadow-amber-500/20 active:scale-95 disabled:opacity-50 cursor-pointer"
              >
                {loading ? 'Saving...' : 'Save Profile'}
              </button>
            </form>
          </section>

          <section className="bg-white dark:bg-[#11162b] rounded-3xl p-6 sm:p-8 border border-gray-200 dark:border-white/[0.08]">
            <h2 className="font-display text-xl font-bold text-gray-950 dark:text-white mb-5 flex items-center gap-2.5">
              <Bookmark className="w-5 h-5 text-[#7c5cff]" />
              Saved Library
            </h2>
            <div className="text-center py-12 bg-gray-50 dark:bg-white/[0.03] rounded-2xl border border-dashed border-gray-200 dark:border-white/10">
              <Heart className="w-10 h-10 mx-auto text-slate-400 opacity-60 mb-3" />
              <h3 className="font-display font-bold text-lg text-gray-950 dark:text-white mb-1">Nothing saved yet</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Content you bookmark or save will appear in this shelf.</p>
            </div>
          </section>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
          <div className="bg-[#f5b942]/10 rounded-3xl p-6 sm:p-7 border border-[#f5b942]/30">
            <h3 className="text-xs font-bold text-[#f5b942] uppercase tracking-wider mb-5">Subscription Status</h3>

            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-[#f5b942]/20 text-[#f5b942] flex items-center justify-center">
                <Crown className="w-6 h-6" />
              </div>
              <div>
                <p className="font-display font-bold text-gray-950 dark:text-white text-xl">
                  {user?.isSubscribed ? 'Premium Member' : 'Free Account'}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {user?.isSubscribed ? 'Full access enabled' : 'Limited resolution & archives'}
                </p>
              </div>
            </div>

            {!user?.isSubscribed && (
              <Link
                to="/subscribe"
                className="block text-center w-full bg-[#f5b942] hover:bg-[#ffd166] text-[#070913] font-bold py-3 rounded-full text-sm transition-all active:scale-95"
              >
                ★ Upgrade to Premium
              </Link>
            )}
          </div>

          <div className="bg-white dark:bg-[#11162b] rounded-3xl p-6 sm:p-7 border border-gray-200 dark:border-white/[0.08]">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-5">Activity</h3>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#14b8a6]/15 text-[#14b8a6] flex items-center justify-center">
                <Activity className="w-6 h-6" />
              </div>
              <div>
                <p className="font-display font-bold text-gray-950 dark:text-white text-3xl tabular-nums">{user?.totalViews || 0}</p>
                <p className="text-xs text-slate-400">Total services attended</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
