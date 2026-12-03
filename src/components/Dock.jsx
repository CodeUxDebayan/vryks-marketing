import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Folder, Briefcase, Layers, Users, Mail, HelpCircle, SlidersHorizontal } from 'lucide-react';
import { APPS } from '../data/studio';

const ICON_MAP = {
  notes: Layers,
  services: Briefcase,
  projects: Folder,
  team: Users,
  contact: Mail,
  help: HelpCircle,
  settings: SlidersHorizontal,
};

export function Dock({ visible, activeApp, onToggle, onOpenApp }) {
  const dockRef = useRef(null);
  const timerRef = useRef(0);

  useEffect(() => {
    const el = dockRef.current;
    if (!el) return;
    gsap.killTweensOf(el);
    if (visible) {
      gsap.set(el, { visibility: 'visible', pointerEvents: 'auto' });
      gsap.fromTo(
        el,
        { opacity: 0, y: 24, scale: 0.92 },
        { opacity: 1, y: 0, scale: 1, duration: 0.42, ease: 'power3.out' }
      );
    } else {
      gsap.to(el, {
        opacity: 0,
        y: 22,
        scale: 0.92,
        duration: 0.3,
        ease: 'power3.inOut',
        onComplete: () => gsap.set(el, { visibility: 'hidden', pointerEvents: 'none' }),
      });
    }
  }, [visible]);

  const scheduleHide = () => {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => onToggle(false), 420);
  };

  const cancelHide = () => clearTimeout(timerRef.current);

  const handlePointerMove = (e) => {
    const el = dockRef.current;
    if (!el || !visible) return;
    const buttons = [...el.querySelectorAll('button')];
    buttons.forEach((b) => {
      const r = b.getBoundingClientRect();
      const dist = Math.abs(e.clientX - (r.left + r.width / 2));
      const scale = Math.max(1, 1.38 - dist / 140);
      const lift = -(scale - 1) * 18;
      gsap.to(b.querySelector('.dock-art'), {
        scale,
        y: lift,
        duration: 0.16,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    });
  };

  const resetMagnify = () => {
    const el = dockRef.current;
    if (!el) return;
    el.querySelectorAll('.dock-art').forEach((art) => {
      gsap.to(art, { scale: 1, y: 0, duration: 0.25, ease: 'power2.out', overwrite: 'auto' });
    });
  };

  return (
    <div
      className={`dock-edge${visible ? ' visible' : ''}`}
      id="dock-edge"
      onMouseEnter={() => {
        cancelHide();
        onToggle(true);
      }}
      onMouseLeave={scheduleHide}
    >
      <button
        className="dock-handle"
        aria-label={visible ? 'Hide dock' : 'Show dock'}
        aria-expanded={visible}
        onClick={() => onToggle(!visible)}
      >
        <span />
      </button>
      <div
        ref={dockRef}
        className="dock"
        id="dock"
        onPointerMove={handlePointerMove}
        onPointerLeave={resetMagnify}
      >
        {APPS.map((a) => {
          const Icon = ICON_MAP[a.id] || Folder;
          return (
            <button
              key={a.id}
              type="button"
              className={activeApp === a.id ? 'running' : ''}
              aria-label={a.label}
              onClick={() => onOpenApp(a.id)}
            >
              <i className="dock-art">
                <Icon size={22} />
              </i>
              <span className="dock-tip">{a.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
