import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Tv, Share2, Check, Heart, Gift, Flame, Video, Radio, Sparkles, CalendarClock } from 'lucide-react';
import { streamsApi, programsApi } from '../services/api';
import VideoPlayer from '../components/ui/VideoPlayer';

const UPCOMING_FALLBACK = [
  { id: 'u1', title: "Kids' Praise Live Celebration", schedule_time: 'Saturday · 10:00 AM', category: 'Kids & Family' },
  { id: 'u2', title: 'All-Night Believers Intercession', schedule_time: 'Sunday · 21:00 GMT+1', category: 'Prayer & Worship' },
];

export default function LiveTvPage() {
  const [loading, setLoading] = useState(true);
  const [stream, setStream] = useState(null);
  const [upcoming, setUpcoming] = useState(UPCOMING_FALLBACK);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    async function fetchLiveStream() {
      setLoading(true);
      try {
        const [res, progRes] = await Promise.all([
          streamsApi.getLive(),
          programsApi.getPrograms().catch(() => null),
        ]);
        if (progRes?.success && Array.isArray(progRes.data?.upcoming) && progRes.data.upcoming.length > 0) {
          setUpcoming(progRes.data.upcoming.slice(0, 3));
        }
        if (res.success && res.streams && res.streams.length > 0) {
          setStream(res.streams[0]);
        } else {
          setError('There is no active live broadcast at the moment. Please check back later.');
        }
      } catch (err) {
        setError('Failed to load the live stream. Please try again.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchLiveStream();
  }, []);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: stream?.title || 'Virtual Praise Room Live TV',
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[70dvh]">
        <div className="w-10 h-10 border-4 border-white/10 border-t-[#f5b942] rounded-full animate-spin mb-4" />
        <p className="text-slate-400 font-medium text-sm">Tuning in to Live TV...</p>
      </div>
    );
  }

  if (error || !stream) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-14 sm:py-20 text-center">
        <div className="bg-white dark:bg-[#11162b] p-8 sm:p-12 rounded-3xl border border-gray-200 dark:border-white/[0.08] shadow-xl">
          <div className="w-16 h-16 rounded-2xl bg-[#7c5cff]/15 border border-[#7c5cff]/25 flex items-center justify-center mx-auto mb-5 text-[#7c5cff]">
            <Tv className="w-8 h-8" />
          </div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#f5b942] mb-2">
            Broadcast Status
          </p>
          <h1 className="font-display text-3xl font-bold text-gray-950 dark:text-white mb-2">
            Currently Off Air
          </h1>
          <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto text-sm leading-relaxed mb-7">
            {error || 'There is no active live broadcast at the moment. Explore thousands of recorded teachings while you wait.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
            <Link
              to="/videos"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#f5b942] hover:bg-[#ffd166] text-[#070913] font-bold text-sm transition-all"
            >
              <Video className="w-4 h-4" /> Browse Library
            </Link>
            <Link
              to="/crusades"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white font-semibold text-sm transition-all"
            >
              <Flame className="w-4 h-4 text-[#f5b942]" /> Digital Crusades
            </Link>
          </div>

          {upcoming.length > 0 && (
            <div className="text-left border-t border-gray-200 dark:border-white/[0.08] pt-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#5b3ee4] dark:text-[#f5b942] mb-3 flex items-center gap-1.5">
                <CalendarClock className="w-3.5 h-3.5" /> Upcoming Schedule
              </p>
              <div className="space-y-2.5">
                {upcoming.map((u) => (
                  <div key={u.id} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-gray-50 dark:bg-white/[0.04] border border-gray-200/70 dark:border-white/[0.06]">
                    <div className="min-w-0">
                      <p className="font-display font-bold text-sm text-gray-950 dark:text-white truncate">{u.title}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{u.category || 'Broadcast'}</p>
                    </div>
                    <span className="shrink-0 text-xs font-semibold text-[#5b3ee4] dark:text-[#f5b942]">{u.schedule_time || 'Coming Soon'}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8">

      {/* Compact Broadcast Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#e11d48] text-white text-xs font-bold uppercase tracking-wider shadow-md shadow-rose-600/30">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            On Air
          </span>
          <h1 className="font-display text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-gray-950 dark:text-white">
            {stream.title}
          </h1>
        </div>

        <button
          onClick={handleShare}
          className="self-start sm:self-auto shrink-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#f5b942] hover:bg-[#ffd166] text-[#070913] rounded-full transition-all text-xs sm:text-sm font-bold shadow-md shadow-amber-500/20 active:scale-95 cursor-pointer"
        >
          {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
          {copied ? 'Link Copied!' : 'Share Live Stream'}
        </button>
      </div>

      {/* Theater Stage + Companion Engagement Rail */}
      <div className="grid lg:grid-cols-12 gap-5 lg:gap-6 items-start">

        {/* Left 8 cols: Constrained Above-the-Fold Player */}
        <div className="lg:col-span-8 min-w-0 space-y-4">
          <div className="rounded-2xl sm:rounded-3xl p-1 bg-gradient-to-br from-[#6344e7]/40 via-white/10 to-[#f5b942]/25 shadow-2xl">
            <div className="relative aspect-video max-h-[68dvh] w-full bg-black rounded-[14px] sm:rounded-[20px] overflow-clip">
              <VideoPlayer
                src={stream.stream_url}
                poster={stream.thumbnail_url}
                title={stream.title}
                isLive
              />
            </div>
          </div>

          {/* Program Description Card */}
          <div className="bg-white dark:bg-[#11162b] rounded-2xl p-5 sm:p-6 border border-gray-200 dark:border-white/[0.08]">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#f5b942] mb-2">
              <Radio className="w-3.5 h-3.5" />
              <span>24/7 Global Broadcast</span>
            </div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-gray-950 dark:text-white mb-2">
              {stream.title}
            </h2>
            {stream.description ? (
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed whitespace-pre-wrap">
                {stream.description}
              </p>
            ) : (
              <p className="text-slate-500 dark:text-slate-400 text-sm">
                Continuous worship, prayer, and ministry broadcast streaming live to believers around the world.
              </p>
            )}
          </div>
        </div>

        {/* Right 4 cols: Companion Action Panel */}
        <aside className="lg:col-span-4 min-w-0 space-y-4">
          <div className="bg-white dark:bg-[#11162b] rounded-2xl p-5 sm:p-6 border border-gray-200 dark:border-white/[0.08] space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#5b3ee4] dark:text-[#f5b942]">
                Participate Live
              </span>
              <Sparkles className="w-4 h-4 text-[#f5b942]" />
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Respond to the Word, sow a seed of partnership, or invite friends into a digital crusade room.
            </p>

            <div className="space-y-2.5 pt-1">
              <Link
                to="/salvation"
                className="flex items-center justify-between w-full px-4 py-3 rounded-xl bg-[#e11d48]/10 hover:bg-[#e11d48]/20 border border-[#e11d48]/30 text-rose-600 dark:text-rose-300 text-sm font-bold transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Heart className="w-4 h-4 fill-current" />
                  Give Your Life to Christ
                </span>
                <span aria-hidden="true">→</span>
              </Link>

              <Link
                to="/give"
                className="flex items-center justify-between w-full px-4 py-3 rounded-xl bg-[#f5b942]/10 hover:bg-[#f5b942]/20 border border-[#f5b942]/30 text-amber-700 dark:text-[#f5b942] text-sm font-bold transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Gift className="w-4 h-4" />
                  Give Offerings &amp; Partner
                </span>
                <span aria-hidden="true">→</span>
              </Link>

              <Link
                to="/crusades"
                className="flex items-center justify-between w-full px-4 py-3 rounded-xl bg-gray-100 dark:bg-white/[0.05] hover:bg-gray-200 dark:hover:bg-white/[0.1] border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white text-sm font-semibold transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Flame className="w-4 h-4 text-[#7c5cff]" />
                  Host or Join a Crusade
                </span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className="bg-white dark:bg-[#11162b] rounded-2xl p-5 border border-gray-200 dark:border-white/[0.08]">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5b3ee4] dark:text-[#f5b942] mb-3 flex items-center gap-1.5">
              <CalendarClock className="w-3.5 h-3.5" />
              Coming Up Next
            </p>
            <div className="space-y-2.5">
              {upcoming.map((u) => (
                <div key={u.id} className="p-3 rounded-xl bg-gray-50 dark:bg-white/[0.04] border border-gray-200/70 dark:border-white/[0.06]">
                  <p className="font-display font-bold text-sm text-gray-950 dark:text-white line-clamp-1">{u.title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{u.schedule_time || 'Coming Soon'}</p>
                </div>
              ))}
            </div>
            <Link
              to="/videos"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5b3ee4] dark:text-[#f5b942] hover:underline mt-4"
            >
              Explore Video Library →
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
