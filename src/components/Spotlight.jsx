import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Search } from 'lucide-react';
import { APPS, PROJECTS, SERVICES } from '../data/studio';

export function Spotlight({ open, onClose, onOpenApp }) {
  const [query, setQuery] = useState('');
  const boxRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const el = boxRef.current;
    if (el) {
      gsap.fromTo(el, { opacity: 0, y: -12, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.28, ease: 'power3.out' });
    }
    setTimeout(() => inputRef.current?.focus(), 20);
  }, [open]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const items = [
    ...APPS.map((a) => ({ label: a.label, sub: 'App', app: a.id })),
    ...SERVICES.map((s) => ({ label: s.name, sub: 'Service', app: 'services' })),
    ...PROJECTS.map((p) => ({ label: p.name, sub: p.tag, app: 'projects' })),
  ].filter((item) => !q || item.label.toLowerCase().includes(q) || item.sub.toLowerCase().includes(q));

  return (
    <div className="search-layer" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={boxRef} className="spotlight" role="dialog" aria-label="Search studio">
        <div className="spotlight-input">
          <Search size={16} />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search apps, services, or projects…"
            onKeyDown={(e) => {
              if (e.key === 'Escape') onClose();
              if (e.key === 'Enter' && items[0]) {
                onOpenApp(items[0].app);
                onClose();
              }
            }}
          />
        </div>
        <div className="spotlight-results">
          {items.slice(0, 7).map((item, i) => (
            <button
              key={`${item.label}-${i}`}
              type="button"
              onClick={() => {
                onOpenApp(item.app);
                onClose();
              }}
            >
              <span>{item.label}</span>
              <small>{item.sub}</small>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
