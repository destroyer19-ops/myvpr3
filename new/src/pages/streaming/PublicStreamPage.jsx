import React, { useEffect, useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { Settings, Check } from 'lucide-react';

export default function PublicStreamPage() {
  const { username } = useParams();
  const [streamData, setStreamData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const videoRef = useRef(null);
  const playerRef = useRef(null);

  // Player quality state
  const [qualities, setQualities] = useState([]);
  const [activeQuality, setActiveQuality] = useState(null);
  const [isAuto, setIsAuto] = useState(true);
  const [showQualityMenu, setShowQualityMenu] = useState(false);

  useEffect(() => {
    async function fetchStream() {
      try {
        const res = await fetch(`/api/streaming/watch/${username}`);
        const json = await res.json();
        if (json.success) {
          setStreamData(json.data);
        } else {
          setError(json.message || 'Stream not found.');
        }
      } catch (err) {
        setError('Failed to fetch stream details.');
      } finally {
        setLoading(false);
      }
    }
    fetchStream();
  }, [username]);

  // Initialize IVS Player once we have the playback_url
  useEffect(() => {
    if (!streamData?.playback_url || !videoRef.current) return;

    const loadPlayer = async () => {
      // Check if IVS player script is already loaded
      if (!window.IVSPlayer) {
        await new Promise((resolve, reject) => {
          const script = document.createElement('script');
          script.src = 'https://player.live-video.net/1.31.0/amazon-ivs-player.min.js';
          script.onload = resolve;
          script.onerror = reject;
          document.body.appendChild(script);
        });
      }

      if (window.IVSPlayer.isPlayerSupported) {
        const player = window.IVSPlayer.create();
        player.attachHTMLVideoElement(videoRef.current);

        // Quality and state listeners
        const { PlayerEventType, PlayerState } = window.IVSPlayer;
        player.addEventListener(PlayerEventType.QUALITY_CHANGED, (quality) => {
          setActiveQuality(quality);
        });
        player.addEventListener(PlayerEventType.STATE_CHANGED, (state) => {
          if (state === PlayerState.PLAYING) {
            try {
              const qList = player.getQualities() || [];
              setQualities(qList);
              setIsAuto(player.isAutoQualityMode());
              setActiveQuality(player.getQuality());
            } catch (qErr) {
              console.warn("Could not query player qualities:", qErr);
            }
          }
        });

        player.load(streamData.playback_url);
        player.play();
        playerRef.current = player;
      }
    };

    loadPlayer();

    return () => {
      if (playerRef.current) {
        playerRef.current.delete();
        playerRef.current = null;
      }
    };
  }, [streamData]);

  const handleSelectQuality = (q) => {
    const player = playerRef.current;
    if (!player) return;

    if (q === 'auto') {
      player.setAutoQualityMode(true);
      setIsAuto(true);
      setActiveQuality(player.getQuality());
    } else {
      player.setAutoQualityMode(false);
      player.setQuality(q, true);
      setIsAuto(false);
      setActiveQuality(q);
    }
    setShowQualityMenu(false);
  };

  // Initialize N-Gage Chat
  useEffect(() => {
    if (!streamData?.chat_room_id) return;

    const loadNgage = async () => {
      // Load script if not present
      if (!window.Ngage) {
        await new Promise((resolve, reject) => {
          const script = document.createElement('script');
          script.src = '/N-gage/Ngage/Ngage.js';
          script.onload = resolve;
          script.onerror = reject;
          document.body.appendChild(script);
        });
      }
      
      // Load CSS if not present
      if (!document.querySelector('link[href="/N-gage/Ngage/Ngage.css"]')) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = '/N-gage/Ngage/Ngage.css';
        document.head.appendChild(link);
      }

      // We use a dummy guest user for public viewer for now, or you can pass actual logged-in user state
      const myCommentBox = new window.Ngage({
        anchor: "#ngage-chat-container",
        id: streamData.chat_room_id,
        userID: "guest_" + Math.floor(Math.random() * 10000), 
        username: "Viewer",
        endpoint: "/N-gage/Ngage/Ngage.php"
      });
      
      myCommentBox.init();
    };

    loadNgage();
  }, [streamData]);

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[70dvh]">
        <div className="w-10 h-10 border-4 border-white/10 border-t-[#f5b942] rounded-full animate-spin mb-3" />
        <p className="text-slate-400 text-sm">Loading stream...</p>
      </div>
    );
  }

  if (error || !streamData) {
    return (
      <div className="flex flex-col items-center justify-center p-8 sm:p-12 text-center text-gray-950 dark:text-white min-h-[65dvh]">
        <div className="bg-white dark:bg-[#11162b] border border-gray-200 dark:border-white/[0.08] rounded-3xl p-8 sm:p-12 max-w-md w-full">
          <div className="text-5xl mb-4">📺</div>
          <h1 className="font-display text-2xl font-bold mb-2">Stream Offline</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm">{error || 'This user is not currently broadcasting.'}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1400px] mx-auto px-0 lg:px-6 py-0 lg:py-6 min-h-[calc(100dvh-80px)] flex flex-col lg:flex-row gap-4 lg:gap-6">
      {/* Main Video Section */}
      <div className="flex-1 bg-black flex flex-col lg:rounded-3xl overflow-clip relative shadow-2xl border border-white/10 min-h-[260px] aspect-video lg:aspect-auto">
        <video
          ref={videoRef}
          className="w-full h-full object-contain bg-black"
          controls
          playsInline
        />

        {/* Stream Info Overlay */}
        <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-black/85 to-transparent p-4 sm:p-5 flex justify-between items-start pointer-events-none z-10">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-[#e11d48] text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              Live
            </div>
            <h1 className="font-display text-lg sm:text-xl font-bold text-white drop-shadow-md">{username}'s Broadcast</h1>
          </div>

          {qualities.length > 0 && (
            <div className="relative pointer-events-auto">
              <button
                type="button"
                onClick={() => setShowQualityMenu(!showQualityMenu)}
                className="bg-black/70 hover:bg-black/90 text-white text-xs font-semibold px-3.5 py-1.5 rounded-full border border-white/20 backdrop-blur-md flex items-center gap-1.5 transition-all shadow-md cursor-pointer"
                title="Select Playback Quality"
              >
                <Settings className="w-3.5 h-3.5 text-[#f5b942]" />
                <span>{isAuto ? `Auto (${activeQuality?.name || 'ABR'})` : (activeQuality?.name || 'HD')}</span>
              </button>

              {showQualityMenu && (
                <div className="absolute right-0 mt-1.5 w-36 bg-white dark:bg-[#11162b] border border-gray-200 dark:border-white/10 rounded-2xl shadow-2xl py-1 text-xs text-gray-900 dark:text-white z-30">
                  <button
                    type="button"
                    onClick={() => handleSelectQuality('auto')}
                    className={`w-full text-left px-3 py-2 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-white/[0.06] transition-colors ${isAuto ? 'text-[#f5b942] font-bold' : 'text-gray-700 dark:text-slate-300'}`}
                  >
                    <span>Auto (ABR)</span>
                    {isAuto && <Check className="w-3.5 h-3.5" />}
                  </button>
                  {qualities.map((q) => {
                    const isSelected = !isAuto && activeQuality?.name === q.name;
                    return (
                      <button
                        key={q.name}
                        type="button"
                        onClick={() => handleSelectQuality(q)}
                        className={`w-full text-left px-3 py-2 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-white/[0.06] transition-colors ${isSelected ? 'text-[#f5b942] font-bold' : 'text-gray-700 dark:text-slate-300'}`}
                      >
                        <span>{q.name}</span>
                        {isSelected && <Check className="w-3.5 h-3.5" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Engagement / Chat Sidebar */}
      <div className="w-full lg:w-96 bg-white dark:bg-[#11162b] lg:rounded-3xl border border-gray-200 dark:border-white/[0.08] flex flex-col shrink-0 overflow-clip">
        <div className="p-4 sm:p-5 border-b border-gray-100 dark:border-white/[0.08]">
          <h2 className="font-display font-bold text-gray-950 dark:text-white">Live Chat</h2>
          <p className="text-xs text-slate-400">Room: {streamData.chat_room_id}</p>
        </div>

        <div className="flex-1 min-h-[280px] bg-white dark:bg-[#0b0f1f]" id="ngage-chat-container" />

        <div className="p-4 border-t border-gray-100 dark:border-white/[0.08] flex gap-2.5">
          <a
            href="/give"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-[#f5b942] hover:bg-[#ffd166] text-[#070913] font-bold py-2.5 px-4 rounded-full transition-all text-xs text-center"
          >
            Give Offering
          </a>
          <a
            href="/salvation"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-[#14b8a6] hover:bg-[#0d9488] text-[#070913] font-bold py-2.5 px-4 rounded-full transition-all text-xs text-center"
          >
            Salvation
          </a>
        </div>
      </div>
    </div>
  );
}
