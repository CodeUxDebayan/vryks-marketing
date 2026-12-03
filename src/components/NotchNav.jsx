import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CalendarDays, Clock, Layers, LayoutGrid, Music2, Pause, Play, RotateCcw, ArrowUpRight } from 'lucide-react';
import { APPS } from '../data/studio';

const fmt = (sec) => {
  const s = Math.max(0, Math.floor(sec || 0));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

export function NotchNav({ open, onToggle, onOpenApp }) {
  const [tab, setTab] = useState('nudge');
  const [dayOffset, setDayOffset] = useState(0);
  const [now, setNow] = useState(() => new Date());
  const [audioState, setAudioState] = useState({ playing: false, current: 0, duration: 0 });
  const audioRef = useRef(null);
  const drawerRef = useRef(null);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const el = drawerRef.current;
    if (!el) return;
    gsap.killTweensOf(el);
    if (open) {
      gsap.set(el, { display: 'flex', pointerEvents: 'auto' });
      gsap.fromTo(
        el,
        { opacity: 0, y: -12, scale: 0.94 },
        { opacity: 1, y: 0, scale: 1, duration: 0.48, ease: 'back.out(1.35)' }
      );
    } else {
      gsap.to(el, {
        opacity: 0,
        y: -8,
        scale: 0.95,
        duration: 0.28,
        ease: 'power3.inOut',
        onComplete: () => gsap.set(el, { display: 'none', pointerEvents: 'none' }),
      });
    }
  }, [open]);

  const getAudio = () => {
    if (audioRef.current) return audioRef.current;
    const a = new Audio('/assets/bg.mp3');
    a.loop = true;
    a.volume = 0.55;
    a.preload = 'metadata';
    a.addEventListener('loadedmetadata', () => {
      if (isFinite(a.duration)) setAudioState((s) => ({ ...s, duration: a.duration }));
    });
    a.addEventListener('timeupdate', () => {
      setAudioState((s) =>
        Math.floor(s.current) !== Math.floor(a.currentTime) ? { ...s, current: a.currentTime } : s
      );
    });
    a.addEventListener('play', () => setAudioState((s) => ({ ...s, playing: true })));
    a.addEventListener('pause', () => setAudioState((s) => ({ ...s, playing: false })));
    audioRef.current = a;
    return a;
  };

  const toggleAudio = () => {
    const a = getAudio();
    if (a.paused) a.play().catch(() => setAudioState((s) => ({ ...s, playing: false })));
    else a.pause();
  };

  const restartAudio = () => {
    const a = getAudio();
    a.currentTime = 0;
    setAudioState((s) => ({ ...s, current: 0 }));
  };

  const seekAudio = (e) => {
    const a = getAudio();
    if (!isFinite(a.duration)) return;
    const r = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    a.currentTime = ratio * a.duration;
    setAudioState((s) => ({ ...s, current: a.currentTime }));
  };

  const pct = audioState.duration ? Math.min(100, (audioState.current / audioState.duration) * 100) : 0;

  return (
    <div className={`notch-area${open ? ' open' : ''}`}>
      <button
        className={`notch${audioState.playing ? ' playing' : ''}`}
        id="notch"
        aria-label={`${open ? 'Close' : 'Open'} studio navigation`}
        aria-expanded={open}
        aria-controls="studio-nav"
        onClick={() => onToggle(!open)}
      >
        <span className="lens" />
        <span className="notch-handle" />
        <span className="notch-eq" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>

      <nav ref={drawerRef} className="notch-nav" id="studio-nav" aria-label="Studio navigation" style={{ display: 'none' }}>
        <div className="notch-bar">
          <div className="notch-tabs">
            <button type="button" className="notch-tab" aria-pressed={tab === 'nudge'} onClick={() => setTab('nudge')}>
              <Layers size={12} /> Nudge
            </button>
            <button type="button" className="notch-tab" aria-pressed={tab === 'apps'} onClick={() => setTab('apps')}>
              <LayoutGrid size={12} /> Apps
            </button>
          </div>
          <button type="button" className="notch-pill-btn" onClick={toggleAudio}>
            <img src="/assets/notch-cover.webp" alt="" />
            <span>{audioState.playing ? fmt(audioState.current) : now.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
          </button>
        </div>

        {tab === 'nudge' ? (
          <div className="nudge-drawer">
            <div className="nudge-card">
              <div className="nudge-track">
                <div className="nudge-track__art">
                  <img src="/assets/notch-cover.webp" alt="" />
                  <span className="nudge-track__badge" aria-hidden="true">
                    <Music2 size={10} />
                  </span>
                </div>
                <div className="nudge-track__meta">
                  <div className="nudge-track__title">
                    Studio ambience
                    {audioState.playing && (
                      <span className="nudge-eq" aria-hidden="true">
                        <span />
                        <span />
                        <span />
                      </span>
                    )}
                  </div>
                  <div className="nudge-track__sub">Recorded for this site</div>
                  <div className="nudge-track__controls">
                    <button type="button" className="nudge-bare" aria-label="Restart track" onClick={restartAudio}>
                      <RotateCcw size={13} />
                    </button>
                    <button type="button" className="nudge-bare" aria-label={audioState.playing ? 'Pause' : 'Play'} onClick={toggleAudio}>
                      {audioState.playing ? <Pause size={13} /> : <Play size={13} />}
                    </button>
                  </div>
                </div>
              </div>
              <div className="nudge-scrub">
                <span>{fmt(audioState.current)}</span>
                <div className="nudge-scrub__bar" role="slider" aria-label="Seek" tabIndex={0} onClick={seekAudio}>
                  <div className="nudge-scrub__fill" style={{ transform: `scaleX(${pct / 100})` }} />
                </div>
                <span>{fmt(audioState.duration)}</span>
              </div>
            </div>

            <div className="nudge-col">
              <div className="nudge-card">
                <div className="nudge-cal__head">
                  <span className="nudge-cal__month">
                    <CalendarDays size={12} color="#eaff00" />
                    {now.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                  </span>
                  <span>{now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })}</span>
                </div>
                <div className="nudge-cal__days">
                  {[0, 1, 2, 3, 4].map((o) => {
                    const d = new Date(now.getTime() + o * 86400000);
                    return (
                      <button
                        key={o}
                        type="button"
                        className="nudge-day"
                        aria-pressed={dayOffset === o}
                        onClick={() => setDayOffset(o)}
                      >
                        <span className="nudge-day__dow">{d.toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 2)}</span>
                        <span>{d.getDate()}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
              <button type="button" className="nudge-row" onClick={() => onOpenApp('contact')}>
                <span className="nudge-row__label">
                  <Clock size={12} color="#eaff00" /> 30-minute working session
                </span>
                <ArrowUpRight size={12} />
              </button>
            </div>

            <button type="button" className="nudge-pod" onClick={() => onOpenApp('contact')}>
              <ArrowUpRight size={15} />
              <div>
                <div className="nudge-pod__title">Book a call</div>
                <div className="nudge-pod__sub">Reply within 24h</div>
              </div>
            </button>
          </div>
        ) : (
          <div className="notch-apps">
            {APPS.map((a) => (
              <button key={a.id} type="button" onClick={() => onOpenApp(a.id)}>
                <span>{a.label}</span>
              </button>
            ))}
          </div>
        )}
      </nav>
    </div>
  );
}
