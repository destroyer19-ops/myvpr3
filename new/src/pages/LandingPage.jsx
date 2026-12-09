import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Play, Tv, Users, Radio, Video, Flame, Heart,
  Gift, ArrowRight, Sparkles, Globe, ShieldCheck, MessageSquare, CalendarClock
} from 'lucide-react';
import { streamsApi, videosApi, programsApi } from '../services/api';
import MediaCover from '../components/ui/MediaCover';

const UPCOMING_FALLBACK = [
  { id: 'u1', title: "Kids' Praise Live Celebration", schedule_time: 'Saturday · 10:00 AM', category: 'Kids & Family' },
  { id: 'u2', title: 'All-Night Believers Intercession', schedule_time: 'Sunday · 21:00 GMT+1', category: 'Prayer & Worship' },
  { id: 'u3', title: 'Global Worship & Word Service', schedule_time: 'Wednesday · 18:00 GMT+1', category: 'Midweek Service' },
];

const FEATURED_FALLBACK = [
  {
    id: 'f1',
    tag: 'Ministration',
    title: 'A Day of Bliss with Pastor Chris (Samoa)',
    language: 'English',
    img: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'f2',
    tag: 'Healing',
    title: 'Healing Streams Live Healing Services',
    language: 'English · French',
  },
  {
    id: 'f3',
    tag: 'Teaching',
    title: 'Sunday Service Highlights & Word',
    language: 'English',
  },
  {
    id: 'f4',
    tag: 'Children',
    title: "Kids' Praise & Interactive Bible Stories",
    language: 'English · Spanish',
  },
  {
    id: 'f5',
    tag: 'Worship',
    title: 'Unending Praise & Choir Medleys',
    language: 'English',
  },
];

const ECOSYSTEM_PILLARS = [
  {
    num: '01',
    title: '24/7 Live TV',
    description: 'Continuous worship, prayer, and ministry broadcasts streaming around the clock in HD.',
    to: '/live-tv',
    cta: 'Tune in now',
    icon: Tv,
    accent: 'text-[#e11d48]',
    glow: 'group-hover:border-rose-500/40',
  },
  {
    num: '02',
    title: 'On-Demand Library',
    description: 'Thousands of teachings, worship sessions, and multilingual programs ready anytime.',
    to: '/videos',
    cta: 'Explore catalog',
    icon: Video,
    accent: 'text-[#14b8a6]',
    glow: 'group-hover:border-teal-500/40',
  },
  {
    num: '03',
    title: 'Digital Crusades',
    description: 'Mobilize your church or cell group into interactive global outreach rooms.',
    to: '/crusades',
    cta: 'View crusades',
    icon: Flame,
    accent: 'text-[#f5b942]',
    glow: 'group-hover:border-amber-400/40',
  },
  {
    num: '04',
    title: 'Broadcast Studio',
    description: 'Go live straight from your browser or connect OBS & vMix with dedicated RTMP keys.',
    to: '/dashboard/streaming',
    cta: 'Open studio',
    icon: Radio,
    accent: 'text-[#7c5cff]',
    glow: 'group-hover:border-[#7c5cff]/50',
  },
];

export default function LandingPage() {
  const [heroStream, setHeroStream] = useState(null);
  const [latestVideos, setLatestVideos] = useState([]);
  const [upcoming, setUpcoming] = useState(UPCOMING_FALLBACK);
  const [videosLoading, setVideosLoading] = useState(true);

  useEffect(() => {
    streamsApi.getLive()
      .then((res) => {
        if (res?.success && res.streams?.length > 0) {
          setHeroStream(res.streams[0]);
        }
      })
      .catch(() => {});

    programsApi.getPrograms()
      .then((res) => {
        if (res?.success && Array.isArray(res.data?.upcoming) && res.data.upcoming.length > 0) {
          setUpcoming(res.data.upcoming.slice(0, 3));
        }
      })
      .catch(() => {});

    videosApi.list()
      .then((res) => {
        if (res?.success && Array.isArray(res.data) && res.data.length > 0) {
          setLatestVideos(res.data.slice(0, 5));
        }
      })
      .catch(() => {})
      .finally(() => setVideosLoading(false));
  }, []);

  const displayVideos = latestVideos.length > 0
    ? latestVideos.map((v, i) => ({
        id: v.id,
        tag: v.category || 'Teaching',
        title: v.title,
        language: v.language || 'English',
        img: v.thumbnail_url,
        to: `/watch/${v.id}`,
        variant: i,
      }))
    : FEATURED_FALLBACK.map((v, i) => ({
        ...v,
        to: '/videos',
        variant: i,
      }));

  return (
    <div className="flex flex-col min-h-dvh bg-[var(--bg-canvas)] text-[var(--text-main)]">

      {/* ── 1. Cinematic Live-First Hero ─────────────────────────────────── */}
      <section className="relative overflow-clip pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24">
        {/* Atmospheric Radial Glows */}
        <div className="pointer-events-none absolute -top-32 left-1/4 w-[480px] h-[480px] rounded-full bg-[#6344e7]/20 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-24 right-1/5 w-[380px] h-[380px] rounded-full bg-[#f5b942]/10 blur-[120px]" />

        <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">

            {/* Left Column: Editorial Headline & Primary Actions */}
            <div className="lg:col-span-6 min-w-0 space-y-5 sm:space-y-6">
              <Link
                to="/live-tv"
                className="inline-flex items-center gap-2.5 max-w-full px-3.5 py-1.5 rounded-full bg-[#e11d48]/10 border border-[#e11d48]/30 text-rose-500 dark:text-rose-300 text-xs font-bold tracking-wide uppercase hover:bg-[#e11d48]/20 transition-colors"
              >
                <span className="w-2 h-2 rounded-full bg-[#e11d48] animate-pulse shrink-0" />
                <span className="truncate">On Air · {heroStream?.title || '24/7 Global Worship Stream'}</span>
              </Link>

              <h1 className="font-display text-[clamp(2.15rem,1.4rem+3.2vw,4rem)] font-extrabold tracking-[-0.03em] leading-[1.05] text-gray-950 dark:text-white">
                Worship without borders,{' '}
                <span className="bg-gradient-to-r from-[#f5b942] via-[#ffd166] to-[#7c5cff] bg-clip-text text-transparent">
                  day and night.
                </span>
              </h1>

              <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl">
                Join live services around the clock, explore thousands of anointed teachings on demand, and mobilize your church in global digital crusades.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/live-tv"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#f5b942] hover:bg-[#ffd166] text-[#070913] font-bold rounded-full transition-all text-sm sm:text-base shadow-lg shadow-amber-500/20 active:scale-95"
                >
                  <Play className="w-4 h-4 fill-[#070913]" />
                  Watch Live Now
                </Link>
                <Link
                  to="/videos"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gray-100 dark:bg-white/[0.06] hover:bg-gray-200 dark:hover:bg-white/[0.12] text-gray-900 dark:text-white font-semibold rounded-full border border-gray-200 dark:border-white/10 transition-all text-sm sm:text-base active:scale-95"
                >
                  Explore Library
                  <ArrowRight className="w-4 h-4 opacity-70" />
                </Link>
              </div>

              {/* Trust / Reach Row */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-xs text-slate-500 dark:text-slate-400 font-medium">
                <span className="inline-flex items-center gap-1.5">
                  <Globe className="w-4 h-4 text-[#f5b942]" /> Global 24/7 Broadcast
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-[#7c5cff]" /> Multi-Church Crusades
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#14b8a6]" /> Browser &amp; RTMP Studio
                </span>
              </div>
            </div>

            {/* Right Column: Live Broadcast Stage Card */}
            <div className="lg:col-span-6 min-w-0">
              <div className="relative rounded-3xl p-1.5 bg-gradient-to-br from-[#6344e7]/40 via-white/10 to-[#f5b942]/30 shadow-2xl">
                <div className="relative rounded-[20px] overflow-clip bg-[#070913] aspect-video group">
                  <MediaCover
                    src={heroStream?.thumbnail_url || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80'}
                    title={heroStream?.title || 'Healing Streams Live Healing Services'}
                    variant={0}
                    className="w-full h-full"
                    imgClassName="opacity-80 group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070913] via-[#070913]/30 to-black/20" />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#e11d48] text-white text-[11px] font-bold uppercase tracking-wider shadow-md">
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                      Live Now
                    </span>
                    <span className="px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-[11px] font-semibold text-white/90">
                      HD Broadcast
                    </span>
                  </div>

                  {/* Center Play Trigger */}
                  <Link
                    to="/live-tv"
                    aria-label="Watch live broadcast"
                    className="absolute inset-0 flex items-center justify-center z-10"
                  >
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#f5b942] text-[#070913] flex items-center justify-center shadow-2xl shadow-amber-500/30 group-hover:scale-110 active:scale-95 transition-transform">
                      <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-[#070913] translate-x-0.5" />
                    </div>
                  </Link>

                  {/* Bottom Stage Info */}
                  <div className="absolute bottom-4 left-4 right-4 z-10 flex items-end justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-[0.16em] text-[#f5b942] font-bold mb-0.5">
                        Featured Broadcast
                      </p>
                      <h2 className="font-display font-bold text-white text-base sm:text-xl truncate">
                        {heroStream?.title || 'Healing Streams Live Healing Services'}
                      </h2>
                    </div>
                    <div className="hidden sm:flex items-end gap-1 h-5 shrink-0" aria-hidden="true">
                      <span className="w-1 bg-[#f5b942] h-3 rounded-full animate-pulse" />
                      <span className="w-1 bg-[#f5b942] h-5 rounded-full animate-pulse [animation-delay:150ms]" />
                      <span className="w-1 bg-[#f5b942] h-2 rounded-full animate-pulse [animation-delay:300ms]" />
                      <span className="w-1 bg-[#f5b942] h-4 rounded-full animate-pulse [animation-delay:450ms]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
          {/* Upcoming Schedule Strip */}
          {upcoming.length > 0 && (
            <div className="mt-12 pt-10 border-t border-gray-200/70 dark:border-white/[0.07]">
              <div className="flex items-center justify-between gap-4 mb-5">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5b3ee4] dark:text-[#f5b942] flex items-center gap-1.5">
                  <CalendarClock className="w-4 h-4" /> Upcoming Broadcasts
                </p>
                <Link to="/live-tv" className="text-xs font-bold text-[#5b3ee4] dark:text-[#f5b942] hover:underline">
                  Open Live TV →
                </Link>
              </div>
              <div className="grid sm:grid-cols-3 gap-4">
                {upcoming.map((u) => (
                  <Link
                    key={u.id}
                    to="/live-tv"
                    className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#11162b] border border-gray-200/80 dark:border-white/[0.08] hover:border-[#f5b942]/40 transition-all flex flex-col justify-between gap-2"
                  >
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      {u.category || 'Broadcast'}
                    </span>
                    <h3 className="font-display font-bold text-base text-gray-950 dark:text-white line-clamp-1">
                      {u.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#5b3ee4] dark:text-[#f5b942]">
                      {u.schedule_time || 'Coming Soon'}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── 2. 01 · The MyVPR Ecosystem (Modular Pillars) ────────────────── */}
      <section className="py-14 sm:py-20 border-t border-gray-200/70 dark:border-white/[0.07] bg-gray-50/70 dark:bg-[#0a0e1d]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5b3ee4] dark:text-[#f5b942] mb-2">
                01 · Unified Platform
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-gray-950 dark:text-white tracking-tight">
                Everything for global worship in one room
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-md">
              Built for believers, churches, and ministries to worship, stream, and host crusades seamlessly on any device.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {ECOSYSTEM_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <Link
                  key={pillar.num}
                  to={pillar.to}
                  className={`group rounded-2xl p-6 bg-white dark:bg-[#11162b] border border-gray-200/80 dark:border-white/[0.08] ${pillar.glow} transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between min-h-[210px]`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-11 h-11 rounded-xl bg-gray-100 dark:bg-white/[0.06] flex items-center justify-center">
                        <Icon className={`w-5 h-5 ${pillar.accent}`} />
                      </div>
                      <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-500">
                        {pillar.num}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-gray-950 dark:text-white mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="pt-5 mt-4 border-t border-gray-100 dark:border-white/[0.06] flex items-center justify-between text-xs font-bold text-[#5b3ee4] dark:text-[#f5b942]">
                    <span>{pillar.cta}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
          {/* Upcoming Schedule Strip */}
          {upcoming.length > 0 && (
            <div className="mt-12 pt-10 border-t border-gray-200/70 dark:border-white/[0.07]">
              <div className="flex items-center justify-between gap-4 mb-5">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5b3ee4] dark:text-[#f5b942] flex items-center gap-1.5">
                  <CalendarClock className="w-4 h-4" /> Upcoming Broadcasts
                </p>
                <Link to="/live-tv" className="text-xs font-bold text-[#5b3ee4] dark:text-[#f5b942] hover:underline">
                  Open Live TV →
                </Link>
              </div>
              <div className="grid sm:grid-cols-3 gap-4">
                {upcoming.map((u) => (
                  <Link
                    key={u.id}
                    to="/live-tv"
                    className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#11162b] border border-gray-200/80 dark:border-white/[0.08] hover:border-[#f5b942]/40 transition-all flex flex-col justify-between gap-2"
                  >
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      {u.category || 'Broadcast'}
                    </span>
                    <h3 className="font-display font-bold text-base text-gray-950 dark:text-white line-clamp-1">
                      {u.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#5b3ee4] dark:text-[#f5b942]">
                      {u.schedule_time || 'Coming Soon'}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── 3. 02 · New in the Library (Mobile-First Snap Rail) ──────────── */}
      <section className="py-14 sm:py-20 border-t border-gray-200/70 dark:border-white/[0.07]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5b3ee4] dark:text-[#f5b942] mb-2">
                02 · On-Demand Teachings
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-gray-950 dark:text-white">
                New in the library
              </h2>
            </div>
            <Link
              to="/videos"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#5b3ee4] dark:text-[#f5b942] hover:underline shrink-0"
            >
              See all teachings <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="content-rail lg:grid lg:grid-cols-5 gap-4 sm:gap-5 hide-scrollbar">
            {videosLoading
              ? Array.from({ length: 5 }).map((_, idx) => (
                  <div key={idx} className="content-rail-item w-[210px] lg:w-auto animate-pulse">
                    <div className="aspect-[3/4] rounded-2xl bg-gray-200 dark:bg-white/[0.06] mb-3" />
                    <div className="h-4 w-4/5 rounded bg-gray-200 dark:bg-white/[0.06] mb-1.5" />
                    <div className="h-3 w-1/2 rounded bg-gray-200 dark:bg-white/[0.06]" />
                  </div>
                ))
              : displayVideos.map((item) => (
                  <Link
                    key={item.id}
                    to={item.to}
                    className="content-rail-item w-[210px] sm:w-[230px] lg:w-auto group flex flex-col"
                  >
                    <div className="relative aspect-[3/4] rounded-2xl overflow-clip border border-gray-200/70 dark:border-white/[0.08] mb-3 shadow-md group-hover:border-[#f5b942]/50 transition-all">
                      <MediaCover
                        src={item.img}
                        title={item.title}
                        badge={item.tag}
                        variant={item.variant}
                        showFallbackTitle
                        className="w-full h-full"
                        imgClassName="group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070913]/90 via-transparent to-transparent" />
                      {item.img && (
                        <div className="absolute top-3 left-3">
                          <span className="px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-[10px] font-bold uppercase tracking-wider text-white">
                            {item.tag}
                          </span>
                        </div>
                      )}
                      <div className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-[#f5b942] text-[#070913] flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all shadow-lg">
                        <Play className="w-4 h-4 fill-[#070913] translate-x-0.5" />
                      </div>
                    </div>

                    <p className="font-display font-bold text-sm text-gray-950 dark:text-white line-clamp-2 leading-snug group-hover:text-[#5b3ee4] dark:group-hover:text-[#f5b942] transition-colors">
                      {item.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{item.language}</p>
                  </Link>
                ))}
          </div>
          {/* Upcoming Schedule Strip */}
          {upcoming.length > 0 && (
            <div className="mt-12 pt-10 border-t border-gray-200/70 dark:border-white/[0.07]">
              <div className="flex items-center justify-between gap-4 mb-5">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5b3ee4] dark:text-[#f5b942] flex items-center gap-1.5">
                  <CalendarClock className="w-4 h-4" /> Upcoming Broadcasts
                </p>
                <Link to="/live-tv" className="text-xs font-bold text-[#5b3ee4] dark:text-[#f5b942] hover:underline">
                  Open Live TV →
                </Link>
              </div>
              <div className="grid sm:grid-cols-3 gap-4">
                {upcoming.map((u) => (
                  <Link
                    key={u.id}
                    to="/live-tv"
                    className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#11162b] border border-gray-200/80 dark:border-white/[0.08] hover:border-[#f5b942]/40 transition-all flex flex-col justify-between gap-2"
                  >
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      {u.category || 'Broadcast'}
                    </span>
                    <h3 className="font-display font-bold text-base text-gray-950 dark:text-white line-clamp-1">
                      {u.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#5b3ee4] dark:text-[#f5b942]">
                      {u.schedule_time || 'Coming Soon'}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── 4. 03 · Ministry Engagement & Studio CTA ─────────────────────── */}
      <section className="py-14 sm:py-20 border-t border-gray-200/70 dark:border-white/[0.07] bg-gray-50/70 dark:bg-[#0a0e1d]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid md:grid-cols-3 gap-4 sm:gap-5">
            <Link
              to="/testimonies"
              className="group rounded-2xl p-6 bg-white dark:bg-[#11162b] border border-gray-200/80 dark:border-white/[0.08] hover:border-[#7c5cff]/50 transition-all"
            >
              <MessageSquare className="w-6 h-6 text-[#7c5cff] mb-4" />
              <h3 className="font-display font-bold text-lg text-gray-950 dark:text-white mb-1.5">
                Praise Reports &amp; Testimonies
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                Read stories of healing and miracles, or share what God has done in your life.
              </p>
              <span className="text-xs font-bold text-[#5b3ee4] dark:text-[#f5b942] inline-flex items-center gap-1">
                Read testimonies <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>

            <Link
              to="/give"
              className="group rounded-2xl p-6 bg-white dark:bg-[#11162b] border border-gray-200/80 dark:border-white/[0.08] hover:border-[#f5b942]/50 transition-all"
            >
              <Gift className="w-6 h-6 text-[#f5b942] mb-4" />
              <h3 className="font-display font-bold text-lg text-gray-950 dark:text-white mb-1.5">
                Partner &amp; Give Offerings
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                Support global broadcasts, digital crusades, and taking the gospel to every nation.
              </p>
              <span className="text-xs font-bold text-[#5b3ee4] dark:text-[#f5b942] inline-flex items-center gap-1">
                Give online <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>

            <Link
              to="/salvation"
              className="group rounded-2xl p-6 bg-white dark:bg-[#11162b] border border-gray-200/80 dark:border-white/[0.08] hover:border-rose-500/50 transition-all"
            >
              <Heart className="w-6 h-6 text-[#e11d48] mb-4" />
              <h3 className="font-display font-bold text-lg text-gray-950 dark:text-white mb-1.5">
                Give Your Life to Christ
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                Pray the prayer of salvation today and receive your free new-believer guide.
              </p>
              <span className="text-xs font-bold text-[#5b3ee4] dark:text-[#f5b942] inline-flex items-center gap-1">
                Pray with us <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </div>

          {/* Flagship Banner */}
          <div className="relative rounded-3xl overflow-clip bg-gradient-to-r from-[#1a1145] via-[#271866] to-[#13182d] border border-white/10 p-7 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="pointer-events-none absolute -right-20 -top-20 w-72 h-72 rounded-full bg-[#f5b942]/15 blur-3xl" />
            <div className="relative z-10 max-w-xl">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#f5b942] mb-2">
                <Sparkles className="w-3.5 h-3.5" /> For Pastors &amp; Ministries
              </span>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-white mb-2">
                Bring your church into the room
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Go live from Broadcast Studio, invite members with a single link, and host digital crusades they can join from any device.
              </p>
            </div>
            <div className="relative z-10 flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/register"
                className="px-6 py-3 bg-[#f5b942] hover:bg-[#ffd166] text-[#070913] text-sm font-bold rounded-full transition-all shadow-lg shadow-amber-500/20 active:scale-95"
              >
                Create Free Account
              </Link>
              <Link
                to="/crusades"
                className="px-6 py-3 bg-white/10 hover:bg-white/15 text-white border border-white/15 text-sm font-semibold rounded-full transition-all active:scale-95"
              >
                Start a Crusade
              </Link>
            </div>
          </div>
          {/* Upcoming Schedule Strip */}
          {upcoming.length > 0 && (
            <div className="mt-12 pt-10 border-t border-gray-200/70 dark:border-white/[0.07]">
              <div className="flex items-center justify-between gap-4 mb-5">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5b3ee4] dark:text-[#f5b942] flex items-center gap-1.5">
                  <CalendarClock className="w-4 h-4" /> Upcoming Broadcasts
                </p>
                <Link to="/live-tv" className="text-xs font-bold text-[#5b3ee4] dark:text-[#f5b942] hover:underline">
                  Open Live TV →
                </Link>
              </div>
              <div className="grid sm:grid-cols-3 gap-4">
                {upcoming.map((u) => (
                  <Link
                    key={u.id}
                    to="/live-tv"
                    className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#11162b] border border-gray-200/80 dark:border-white/[0.08] hover:border-[#f5b942]/40 transition-all flex flex-col justify-between gap-2"
                  >
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      {u.category || 'Broadcast'}
                    </span>
                    <h3 className="font-display font-bold text-base text-gray-950 dark:text-white line-clamp-1">
                      {u.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#5b3ee4] dark:text-[#f5b942]">
                      {u.schedule_time || 'Coming Soon'}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

    </div>
  );
}
