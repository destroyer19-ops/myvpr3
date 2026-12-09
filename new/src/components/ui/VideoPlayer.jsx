import { useState, useEffect, useRef } from 'react';
import {
  Play, Pause, Volume2, VolumeX, Maximize, Minimize, PictureInPicture2
} from 'lucide-react';

function formatClock(sec) {
  if (!sec || isNaN(sec) || !isFinite(sec)) return '0:00';
  const hrs = Math.floor(sec / 3600);
  const mins = Math.floor((sec % 3600) / 60);
  const secs = Math.floor(sec % 60);
  if (hrs > 0) {
    return `${hrs}:${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
  }
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

/**
 * Unified branded media player for Live TV and VOD/Recordings.
 * Supports YouTube embeds as well as native/HLS <video> sources with custom sanctuary-gold controls.
 */
export default function VideoPlayer({
  src,
  poster,
  title = 'Broadcast',
  isLive = false,
  autoPlay = true,
  externalVideoRef = null,
  onLoadedMetadata,
  onTimeUpdate,
  onPause,
  onEnded,
  className = '',
}) {
  const internalRef = useRef(null);
  const containerRef = useRef(null);
  const videoElRef = externalVideoRef || internalRef;

  const [playing, setPlaying] = useState(autoPlay);
  const [muted, setMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const hideTimerRef = useRef(null);

  const isYouTube = src?.includes('youtube.com') || src?.includes('youtu.be');
  let youtubeEmbedUrl = '';
  if (isYouTube && src) {
    let videoId = '';
    if (src.includes('youtube.com/watch')) {
      const urlParams = new URLSearchParams(src.split('?')[1]);
      videoId = urlParams.get('v') || '';
    } else if (src.includes('youtu.be/')) {
      videoId = src.split('youtu.be/')[1].split('?')[0];
    }
    youtubeEmbedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=${autoPlay ? 1 : 0}&rel=0&modestbranding=1${isLive ? '&live=1' : ''}`;
  }

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const revealControls = () => {
    setShowControls(true);
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    hideTimerRef.current = setTimeout(() => {
      if (videoElRef.current && !videoElRef.current.paused) {
        setShowControls(false);
      }
    }, 3000);
  };

  useEffect(() => {
    return () => {
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, []);

  const togglePlay = () => {
    const v = videoElRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
    revealControls();
  };

  const toggleMute = () => {
    const v = videoElRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    revealControls();
  };

  const handleSeek = (e) => {
    const v = videoElRef.current;
    if (!v || !duration) return;
    const nextTime = Number(e.target.value);
    v.currentTime = nextTime;
    setCurrentTime(nextTime);
    revealControls();
  };

  const togglePiP = async () => {
    const v = videoElRef.current;
    if (!v || !document.pictureInPictureEnabled) return;
    try {
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture();
      } else {
        await v.requestPictureInPicture();
      }
    } catch {
      // ignore PiP errors
    }
  };

  const toggleFullscreen = async () => {
    const el = containerRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // ignore fullscreen errors
    }
  };

  if (isYouTube) {
    return (
      <div ref={containerRef} className={`relative w-full h-full bg-black ${className}`}>
        <iframe
          src={youtubeEmbedUrl}
          title={title}
          className="w-full h-full"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  const progressPct = duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;

  return (
    <div
      ref={containerRef}
      onMouseMove={revealControls}
      onTouchStart={revealControls}
      className={`relative w-full h-full bg-black select-none group ${className}`}
    >
      <video
        ref={videoElRef}
        src={src}
        poster={poster}
        autoPlay={autoPlay}
        playsInline
        onClick={togglePlay}
        onPlay={() => setPlaying(true)}
        onPause={(e) => {
          setPlaying(false);
          setShowControls(true);
          onPause?.(e);
        }}
        onEnded={(e) => {
          setPlaying(false);
          setShowControls(true);
          onEnded?.(e);
        }}
        onLoadedMetadata={(e) => {
          setDuration(e.currentTarget.duration || 0);
          setMuted(e.currentTarget.muted);
          onLoadedMetadata?.(e);
        }}
        onTimeUpdate={(e) => {
          setCurrentTime(e.currentTarget.currentTime || 0);
          if (e.currentTarget.duration) setDuration(e.currentTarget.duration);
          onTimeUpdate?.(e);
        }}
        className="w-full h-full object-contain bg-black cursor-pointer"
      >
        Your browser does not support the video tag.
      </video>

      {/* Center Play Overlay when paused */}
      {!playing && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label="Play video"
          className="absolute inset-0 flex items-center justify-center bg-black/30 transition-opacity cursor-pointer"
        >
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#f5b942] text-[#070913] flex items-center justify-center shadow-2xl shadow-amber-500/30 hover:scale-105 active:scale-95 transition-transform">
            <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-[#070913] translate-x-0.5" />
          </div>
        </button>
      )}

      {/* Bottom Branded Control Bar */}
      <div
        className={`absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-black/95 via-black/70 to-transparent px-3 sm:px-5 pt-8 pb-3 transition-opacity duration-200 ${
          showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Scrub Bar (VOD / Recordings) */}
        {!isLive && duration > 0 && (
          <div className="mb-2.5 flex items-center">
            <input
              type="range"
              min={0}
              max={duration}
              step={1}
              value={currentTime}
              onChange={handleSeek}
              aria-label="Seek video"
              style={{
                background: `linear-gradient(to right, #f5b942 ${progressPct}%, rgba(255,255,255,0.22) ${progressPct}%)`,
              }}
              className="w-full h-1.5 rounded-full appearance-none cursor-pointer accent-[#f5b942]"
            />
          </div>
        )}

        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? 'Pause' : 'Play'}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              {playing ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white translate-x-0.5" />}
            </button>

            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? 'Unmute' : 'Mute'}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              {muted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4" />}
            </button>

            {isLive ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#e11d48]/20 border border-[#e11d48]/40 text-rose-300 text-[11px] font-bold uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-[#e11d48] animate-pulse" />
                Live
              </span>
            ) : (
              <span className="text-xs font-medium text-slate-200 tabular-nums">
                {formatClock(currentTime)} <span className="text-slate-400">/ {formatClock(duration)}</span>
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {typeof document !== 'undefined' && document.pictureInPictureEnabled && (
              <button
                type="button"
                onClick={togglePiP}
                aria-label="Picture in Picture"
                title="Picture in Picture"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <PictureInPicture2 className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
              title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
