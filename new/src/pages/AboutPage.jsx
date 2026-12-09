import { Users, Globe, Video, MessageCircle, Sparkles } from 'lucide-react';
import MediaCover from '../components/ui/MediaCover';

export default function AboutPage() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">

      {/* Header */}
      <section className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-[#5b3ee4] dark:text-[#f5b942] font-bold text-xs uppercase tracking-[0.16em] mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Our Vision</span>
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-gray-950 dark:text-white mb-4 tracking-tight">
          About Virtual Praise Room
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto">
          Connecting believers worldwide through non-stop worship, high-definition streaming, and global digital crusades.
        </p>
      </section>

      {/* Content */}
      <section className="max-w-5xl mx-auto space-y-16">
        {/* Mission */}
        <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5b3ee4] dark:text-[#f5b942] mb-2">
              01 · Purpose
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold mb-4 text-gray-950 dark:text-white">
              Our Mission
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Virtual Praise Room (VPR) is a premier digital worship platform dedicated to fostering spiritual connection and global community engagement. Our mission is to provide an intuitive, high-quality environment where individuals, ministries, and faith-based organizations can gather for praise, worship, and teachings without geographical limitations.
            </p>
          </div>
          <div className="relative aspect-[4/3] rounded-3xl overflow-clip border border-gray-200 dark:border-white/10 shadow-2xl">
            <MediaCover
              src="https://images.unsplash.com/photo-1438232992991-995b7058bbb3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
              alt="Worship"
              title="Global Worship Sanctuary"
              variant={0}
              className="w-full h-full"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070913]/80 via-transparent to-transparent" />
          </div>
        </div>

        {/* Services */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5b3ee4] dark:text-[#f5b942] mb-2">
              02 · Capabilities
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold mb-2 text-gray-950 dark:text-white">
              Platform Features
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Designed intentionally for interactive praise and seamless broadcasting.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <ServiceCard
              icon={<Users className="w-5 h-5" />}
              color="bg-[#7c5cff]/15 text-[#7c5cff]"
              title="Virtual Praise Rooms"
              description="Host and participate in real-time video worship sessions with reactions, prayer requests, and live praise along with thousands."
            />
            <ServiceCard
              icon={<Globe className="w-5 h-5" />}
              color="bg-[#f5b942]/15 text-[#f5b942]"
              title="Digital Crusades"
              description="Organize and schedule digital crusades that bring your church, cell group, or ministry together from any device."
            />
            <ServiceCard
              icon={<Video className="w-5 h-5" />}
              color="bg-[#14b8a6]/15 text-[#14b8a6]"
              title="Video On Demand"
              description="Access a rich catalog of recorded teachings, worship nights, children's praise, and ministrations in high definition."
            />
            <ServiceCard
              icon={<MessageCircle className="w-5 h-5" />}
              color="bg-[#e11d48]/15 text-[#e11d48]"
              title="Browser Studio"
              description="Go live directly from your web browser with camera and microphone, or connect professional software like OBS and vMix."
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function ServiceCard({ icon, color, title, description }) {
  return (
    <div className="bg-white dark:bg-[#11162b] rounded-2xl p-6 sm:p-7 border border-gray-200/80 dark:border-white/[0.08] hover:border-[#f5b942]/40 transition-all">
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${color}`}>
        {icon}
      </div>
      <h3 className="font-display font-bold text-lg text-gray-950 dark:text-white mb-2">{title}</h3>
      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{description}</p>
    </div>
  );
}
