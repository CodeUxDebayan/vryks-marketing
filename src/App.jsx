import { useEffect, useState } from 'react';
import { Folder, Search, SlidersHorizontal, Sun, Moon } from 'lucide-react';
import { NotchNav } from './components/NotchNav';
import { Dock } from './components/Dock';
import { FinderWindow } from './components/FinderWindow';
import { Spotlight } from './components/Spotlight';

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('vryks-appearance') === 'light' ? 'light' : 'dark');
  const [notchOpen, setNotchOpen] = useState(false);
  const [dockVisible, setDockVisible] = useState(false);
  const [activeApp, setActiveApp] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [clock, setClock] = useState(() =>
    new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('vryks-appearance', theme);
  }, [theme]);

  useEffect(() => {
    const id = setInterval(() => {
      setClock(new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }));
    }, 15000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((s) => !s);
      } else if (e.key === 'Escape') {
        if (searchOpen) setSearchOpen(false);
        else if (notchOpen) setNotchOpen(false);
        else if (dockVisible) setDockVisible(false);
        else if (activeApp) setActiveApp(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [searchOpen, notchOpen, dockVisible, activeApp]);

  const openApp = (id) => {
    setNotchOpen(false);
    setActiveApp(id);
  };

  return (
    <>
      <img className="wallpaper wallpaper-dark" src="/assets/wallpaper-dark.jpg" fetchPriority="high" alt="" />
      <img className="wallpaper wallpaper-light" src="/assets/wallpaper-light.jpg" alt="" />

      <header className="menubar" aria-label="Desktop controls">
        <button className="studio-button" onClick={() => openApp('notes')} aria-label="About VRYKS" title="About VRYKS">
          <img src="/assets/v-mark.png" alt="" />
        </button>

        <NotchNav
          open={notchOpen}
          onToggle={(v) => {
            setNotchOpen(v);
            if (v) setDockVisible(false);
          }}
          onOpenApp={openApp}
        />

        <div className="tray">
          <button
            className="appearance"
            onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} appearance`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} appearance`}
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <button onClick={() => setSearchOpen(true)} aria-label="Search the studio" title="Search the studio">
            <Search size={15} />
          </button>
          <button onClick={() => openApp('settings')} aria-label="Appearance settings" title="Appearance settings">
            <SlidersHorizontal size={15} />
          </button>
        </div>
      </header>

      <main
        className="desktop"
        aria-label="VRYKS marketing studio"
        onClick={(e) => {
          if (!e.target.closest('.notch-area') && notchOpen) setNotchOpen(false);
          if (!e.target.closest('.dock-edge') && dockVisible) setDockVisible(false);
        }}
      >
        <section className="hero" aria-label="Studio desktop">
          <time className="clock" aria-label="Local time">{clock}</time>
          <button className="explore" onClick={() => openApp('services')}>
            <Folder size={15} /> Explore services
          </button>
        </section>

        <FinderWindow
          activeApp={activeApp}
          theme={theme}
          onSetTheme={setTheme}
          onOpenApp={openApp}
          onClose={() => setActiveApp(null)}
          onMinimize={() => {
            setActiveApp(null);
            setDockVisible(true);
          }}
        />
      </main>

      <Dock
        visible={dockVisible}
        activeApp={activeApp}
        onToggle={setDockVisible}
        onOpenApp={openApp}
      />

      <Spotlight
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onOpenApp={openApp}
      />
    </>
  );
}
