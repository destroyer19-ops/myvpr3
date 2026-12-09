import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Play, Plus, Check, Loader2, ChevronDown, Layers, Search, Globe } from 'lucide-react';
import { videosApi, streamsApi } from '../services/api';
import MediaCover from '../components/ui/MediaCover';

export default function VideosPage() {
  const [videos, setVideos] = useState([]);
  const [languages, setLanguages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedLanguage, setSelectedLanguage] = useState('');
  const [liveStream, setLiveStream] = useState(null);
  const [inMyList, setInMyList] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const params = {};
        if (selectedLanguage) params.language = selectedLanguage;
        if (activeCategory === 'Children') params.children_outreach = '1';
        if (activeCategory === 'Movies') params.movie_outreach = '1';
        if (activeCategory === 'Ministrations') params.ministrations = '1';

        const [videosRes, langRes, liveRes] = await Promise.all([
          videosApi.list(params).catch(() => null),
          videosApi.getLanguages().catch(() => null),
          streamsApi.getLive().catch(() => null)
        ]);

        if (videosRes?.success && Array.isArray(videosRes.data)) {
          setVideos(videosRes.data);
        }
        if (langRes?.success && Array.isArray(langRes.data)) {
          setLanguages(langRes.data);
        }
        if (liveRes?.success && liveRes.streams?.length > 0) {
          setLiveStream(liveRes.streams[0]);
        }
      } catch (error) {
        console.error('Failed to fetch videos:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [activeCategory, selectedLanguage]);

  const sampleTrending = [
    { id: 's1', badge: 'Ministration', coverTitle: 'Day of Bliss', title: 'A Day of Bliss with Pastor Chris (Samoa)', languages: 'English' },
    { id: 's2', badge: 'Ministration', coverTitle: 'Healing Streams', title: 'Healing Streams Live Healing Services', languages: 'English · French' },
    { id: 's3', badge: 'Music', coverTitle: 'Praise Night', title: 'Praise and worship medley', languages: 'English' },
    { id: 's4', badge: 'Children', coverTitle: 'Bible Stories', title: "Children's Bible stories", languages: 'English · Spanish' },
    { id: 's5', badge: 'Teaching', coverTitle: 'Sunday Service', title: 'Sunday Service highlights', languages: 'English' },
    { id: 's6', badge: 'Movie', coverTitle: 'Feature Film', title: 'Faith-based feature film', languages: 'English' },
    { id: 's7', badge: 'Children', coverTitle: "Kids' Praise", title: 'Kids praise and dance', languages: 'English' },
    { id: 's8', badge: 'Teaching', coverTitle: 'On Prayer', title: 'Teaching series on prayer', languages: 'English · Portuguese' },
    { id: 's9', badge: 'Music', coverTitle: 'Choir', title: 'Choir ministration', languages: 'English' },
    { id: 's10', badge: 'Movie', coverTitle: 'Family Drama', title: 'Short drama for the family', languages: 'English · French' }
  ];

  const categoriesList = ['All', 'Ministrations', 'Movies', 'Children', 'Music', 'Teachings'];

  const heroItem = videos.length > 0 ? videos[0] : {
    id: 1,
    title: 'A Day of Bliss with Pastor Chris (Samoa)',
    description: 'Relive a day of worship, the Word and miracles from the Samoa meeting.',
    thumbnail_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80'
  };

  const displayList = videos.length > 0
    ? videos.map((v, i) => {
        const sample = sampleTrending[i % sampleTrending.length];
        return {
          id: v.id,
          badge: v.category || (v.category_ministrations ? 'Ministration' : v.category_movie_outreach ? 'Movie' : v.category_children_outreach ? 'Children' : sample.badge),
          coverTitle: v.title,
          title: v.title,
          languages: v.language || sample.languages,
          thumbnail_url: v.thumbnail_url,
          variant: i,
        };
      })
    : sampleTrending.map((item, i) => ({ ...item, variant: i }));

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">

      {/* ── 1. Hero Featured Grid ─────────────────────────────────── */}
      <div className="grid lg:grid-cols-12 gap-5 lg:gap-6 items-stretch mb-8 sm:mb-12">
        {/* Left Large Featured Card */}
        <div className="lg:col-span-8 flex flex-col min-w-0">
          <div className="relative rounded-3xl overflow-clip bg-[#070913] border border-white/10 shadow-2xl w-full min-w-0 aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:h-full min-h-[320px] sm:min-h-[390px] p-6 sm:p-10 flex flex-col justify-end text-white group">
            <MediaCover
              src={heroItem.thumbnail_url || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80'}
              title={heroItem.title}
              variant={0}
              className="absolute inset-0 w-full h-full"
              imgClassName="opacity-65 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070913] via-[#070913]/65 to-[#070913]/20" />

            <div className="relative z-10 mb-3">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#f5b942] text-[#070913] text-[11px] font-bold uppercase tracking-wider">
                Featured Ministration
              </span>
            </div>

            <div className="relative z-10 max-w-2xl">
              <h1 className="font-display font-extrabold text-2xl sm:text-4xl text-white mb-2 leading-tight">
                {heroItem.title}
              </h1>
              <p className="text-slate-200 text-sm sm:text-base max-w-xl mb-6 leading-relaxed line-clamp-2">
                {heroItem.description || 'Relive a day of worship, the Word and miracles from the global meeting.'}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to={`/watch/${heroItem.id}`}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#f5b942] hover:bg-[#ffd166] text-[#070913] font-bold rounded-full text-sm shadow-lg shadow-amber-500/20 transition-all active:scale-95"
                >
                  <Play className="w-4 h-4 fill-[#070913] translate-x-0.5" /> Play Now
                </Link>
                <button
                  type="button"
                  onClick={() => setInMyList(!inMyList)}
                  className="inline-flex items-center gap-1.5 px-5 py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold rounded-full text-sm backdrop-blur-md transition-all active:scale-95 cursor-pointer"
                >
                  {inMyList ? <Check className="w-4 h-4 text-emerald-400" /> : <Plus className="w-4 h-4" />}
                  {inMyList ? 'Saved to List' : 'Add to My List'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Stack of 2 Cards */}
        <div className="lg:col-span-4 flex flex-col gap-5 min-w-0">
          <Link
            to="/live-tv"
            className="relative overflow-clip bg-gradient-to-br from-[#2b1a6e] via-[#4a2cc5] to-[#17113b] rounded-3xl p-6 sm:p-7 text-white border border-white/10 flex flex-col justify-between min-h-[180px] transition-all hover:border-[#f5b942]/40 group flex-1"
          >
            <div className="pointer-events-none absolute -right-8 -bottom-8 w-40 h-40 rounded-full bg-[#f5b942]/15 blur-2xl" />
            <div className="relative z-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#e11d48] text-white text-[11px] font-bold uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" /> Live Now
              </span>
              <h2 className="font-display font-bold text-xl sm:text-2xl text-white mt-4 mb-1 leading-snug">
                {liveStream?.title || 'Healing Streams Live Healing Services'}
              </h2>
            </div>
            <span className="relative z-10 text-[#f5b942] group-hover:underline font-bold text-sm">
              Join the live service →
            </span>
          </Link>

          <div className="bg-white dark:bg-[#11162b] rounded-3xl p-6 sm:p-7 border border-gray-200 dark:border-white/[0.08] flex flex-col justify-between min-h-[180px] flex-1">
            <div className="w-11 h-11 rounded-xl bg-[#14b8a6]/15 text-[#14b8a6] flex items-center justify-center">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-xl text-gray-950 dark:text-white mb-1 leading-snug">
                Continue your series
              </h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm">
                Pick up teachings and worship sessions you started this week.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── 2. Filter Pills Row ───────────────────────────────────── */}
      <div className="flex items-center gap-2.5 mb-8 overflow-x-auto pb-2 hide-scrollbar w-full max-w-full">
        <div className="relative shrink-0">
          <select
            value={selectedLanguage}
            onChange={(e) => setSelectedLanguage(e.target.value)}
            className="appearance-none bg-white dark:bg-[#11162b] border border-gray-200 dark:border-white/10 text-gray-700 dark:text-slate-200 font-medium pl-8 pr-9 py-2 rounded-full text-sm focus:outline-none focus:border-[#f5b942] cursor-pointer"
          >
            <option value="">All languages</option>
            {languages.map(l => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
          <Globe className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        {categoriesList.map(cat => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 px-4 sm:px-5 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#f5b942] text-[#070913] font-bold shadow-md shadow-amber-500/20'
                  : 'bg-white dark:bg-[#11162b] border border-gray-200 dark:border-white/10 text-gray-700 dark:text-slate-300 hover:border-[#f5b942]/50'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* ── 3. Trending & Catalog Grid ────────────────────────────── */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5b3ee4] dark:text-[#f5b942] mb-1">
              On-Demand Catalog
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-gray-950 dark:text-white">
              Trending this week
            </h2>
          </div>
          <span className="text-xs sm:text-sm text-slate-400 font-medium tabular-nums">
            {displayList.length} titles
          </span>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-[#f5b942]" />
          </div>
        ) : displayList.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-[#11162b] rounded-3xl border border-gray-200 dark:border-white/[0.08]">
            <Search className="w-12 h-12 text-slate-400 mx-auto mb-3 opacity-60" />
            <h3 className="text-lg font-bold text-gray-950 dark:text-white mb-1">No titles found</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Try changing the category or language filter.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
            {displayList.map((item, idx) => (
              <Link
                key={item.id || idx}
                to={`/watch/${item.id}`}
                className="group flex flex-col"
              >
                <div className="relative aspect-[3/4] rounded-2xl overflow-clip border border-gray-200/80 dark:border-white/[0.08] group-hover:border-[#f5b942]/50 transition-all duration-300 mb-3 shadow-md">
                  <MediaCover
                    src={item.thumbnail_url}
                    title={item.coverTitle || item.title}
                    badge={item.badge}
                    variant={item.variant}
                    showFallbackTitle
                    className="w-full h-full"
                    imgClassName="group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070913]/90 via-transparent to-transparent" />
                  {item.thumbnail_url && (
                    <div className="absolute top-3 left-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-white">
                        {item.badge}
                      </span>
                    </div>
                  )}
                  <div className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-[#f5b942] text-[#070913] flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all shadow-lg">
                    <Play className="w-4 h-4 fill-[#070913] translate-x-0.5" />
                  </div>
                </div>

                <h3 className="font-display font-bold text-sm text-gray-950 dark:text-white line-clamp-2 leading-snug group-hover:text-[#5b3ee4] dark:group-hover:text-[#f5b942] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">
                  {item.languages}
                </p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
