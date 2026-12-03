import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { APPS, PROJECTS, SERVICES, TEAM } from '../data/studio';

export function FinderWindow({
  activeApp,
  theme,
  onSetTheme,
  onOpenApp,
  onClose,
  onMinimize,
}) {
  const [zoomed, setZoomed] = useState(false);
  const [history, setHistory] = useState(['notes']);
  const [histIdx, setHistIdx] = useState(0);
  const panelRef = useRef(null);
  const dragRef = useRef(null);

  useEffect(() => {
    if (!activeApp) return;
    setHistory((h) => {
      if (h[histIdx] === activeApp) return h;
      const next = [...h.slice(0, histIdx + 1), activeApp];
      setHistIdx(next.length - 1);
      return next;
    });
  }, [activeApp]);

  useEffect(() => {
    const el = panelRef.current;
    if (!el || !activeApp) return;
    gsap.killTweensOf(el);
    gsap.fromTo(
      el,
      { opacity: 0, scale: 0.94, y: 16 },
      { opacity: 1, scale: 1, y: 0, duration: 0.36, ease: 'power3.out' }
    );
  }, [Boolean(activeApp)]);

  if (!activeApp) return null;

  const appMeta = APPS.find((a) => a.id === activeApp) || APPS[0];

  const startDrag = (e) => {
    if (e.target.closest('button') || zoomed) return;
    const el = panelRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    dragRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top, width: rect.width, height: rect.height };
    el.setPointerCapture?.(e.pointerId);
  };

  const onDrag = (e) => {
    const d = dragRef.current;
    const el = panelRef.current;
    if (!d || !el) return;
    const x = Math.min(Math.max(0, e.clientX - d.x), Math.max(0, window.innerWidth - d.width));
    const y = Math.min(Math.max(42, e.clientY - d.y), Math.max(42, window.innerHeight - d.height));
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const endDrag = () => {
    dragRef.current = null;
  };

  const goBack = () => {
    if (histIdx > 0) {
      const next = histIdx - 1;
      setHistIdx(next);
      onOpenApp(history[next]);
    }
  };

  const goForward = () => {
    if (histIdx < history.length - 1) {
      const next = histIdx + 1;
      setHistIdx(next);
      onOpenApp(history[next]);
    }
  };

  const renderContent = () => {
    switch (activeApp) {
      case 'notes':
        return (
          <>
            <h2>VRYKS Marketing Studio</h2>
            <p className="lead">We design brands, interactive websites, and growth engines that feel effortless.</p>
            <p>Explore our services, recent work, or book a 30-minute working session directly from the Nudge notch.</p>
          </>
        );
      case 'services':
        return (
          <>
            <h2>Services</h2>
            <p className="lead">Senior creative &amp; engineering pods built for speed and craft.</p>
            <div className="cards-grid">
              {SERVICES.map((s) => (
                <div key={s.name} className="info-card">
                  <strong>{s.name}</strong>
                  <p>{s.short}</p>
                </div>
              ))}
            </div>
          </>
        );
      case 'projects':
        return (
          <>
            <h2>Selected Projects</h2>
            <p className="lead">Recent launches across brand, product, and spatial web.</p>
            <div className="cards-grid">
              {PROJECTS.map((p) => (
                <div key={p.name} className="info-card">
                  <img src={p.img} alt={p.name} className="project-thumb" />
                  <small>{p.tag}</small>
                  <strong>{p.name}</strong>
                  <p>{p.desc}</p>
                </div>
              ))}
            </div>
          </>
        );
      case 'team':
        return (
          <>
            <h2>Team</h2>
            <p className="lead">Small by design, senior by default.</p>
            <div className="cards-grid">
              {TEAM.map((t) => (
                <div key={t.name} className="info-card">
                  <strong>{t.name}</strong>
                  <p>{t.role}</p>
                </div>
              ))}
            </div>
          </>
        );
      case 'contact':
        return (
          <>
            <h2>Start a project</h2>
            <p className="lead">Tell us what you’re building. We reply within 24 hours.</p>
            <form
              className="contact-form"
              onSubmit={(e) => {
                e.preventDefault();
                alert('Thanks! Your brief has been noted.');
              }}
            >
              <input type="text" placeholder="Your name" required />
              <input type="email" placeholder="Email address" required />
              <textarea rows={4} placeholder="Project scope, timeline, or goals…" required />
              <button type="submit" className="primary-btn">Send brief</button>
            </form>
          </>
        );
      case 'help':
        return (
          <>
            <h2>Desktop guide</h2>
            <p className="lead">Open the top notch for the Nudge music player &amp; calendar, or reveal the dock at the bottom.</p>
            <h3>Shortcuts</h3>
            <p>Press ⌘K / Ctrl+K to open Spotlight search. Press Escape to close windows or menus.</p>
          </>
        );
      case 'settings':
        return (
          <>
            <h2>Appearance</h2>
            <p className="lead">Choose how the studio desktop looks on this device.</p>
            <div className="settings-list">
              {['dark', 'light'].map((v) => (
                <button
                  key={v}
                  type="button"
                  className="settings-option"
                  aria-pressed={theme === v}
                  onClick={() => onSetTheme(v)}
                >
                  <div className={`theme-preview ${v}`} />
                  <span>{v[0].toUpperCase() + v.slice(1)}</span>
                </button>
              ))}
            </div>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <section
      ref={panelRef}
      className={`app-window${zoomed ? ' zoomed' : ''}`}
      id="app-window"
      aria-label="Studio Finder"
      onPointerMove={onDrag}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      <div className="window-rail">
        <div className="traffic">
          <button type="button" onClick={onClose} aria-label="Close window">×</button>
          <button type="button" onClick={onMinimize} aria-label="Minimize window">−</button>
          <button type="button" onClick={() => setZoomed((z) => !z)} aria-label="Zoom window">+</button>
        </div>
        <nav className="sidebar" aria-label="Studio locations">
          <small>Favourites</small>
          {APPS.filter((a) => a.id !== 'settings').map((a) => (
            <button
              key={a.id}
              type="button"
              className={activeApp === a.id ? 'active' : ''}
              onClick={() => onOpenApp(a.id)}
            >
              {a.label}
            </button>
          ))}
        </nav>
      </div>
      <div className="pane">
        <header
          className="titlebar"
          id="window-handle"
          onPointerDown={startDrag}
          onDoubleClick={(e) => !e.target.closest('button') && setZoomed((z) => !z)}
        >
          <div className="history-controls">
            <button type="button" onClick={goBack} disabled={histIdx === 0} aria-label="Previous folder">
              <ChevronLeft size={15} />
            </button>
            <button type="button" onClick={goForward} disabled={histIdx >= history.length - 1} aria-label="Next folder">
              <ChevronRight size={15} />
            </button>
          </div>
          <strong id="window-title">{appMeta.title}</strong>
        </header>
        <div className="window-body">{renderContent()}</div>
      </div>
    </section>
  );
}
