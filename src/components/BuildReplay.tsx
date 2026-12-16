import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';

interface BuildReplayProps {
  active: boolean;
  onClose: () => void;
}

interface AgentDef {
  id: number;
  color: string;
  hex: string;
}

const AGENT_COLORS = [
  { color: 'text-pink-400', hex: '#f472b6' },
  { color: 'text-cyan-400', hex: '#22d3ee' },
  { color: 'text-yellow-400', hex: '#facc15' },
  { color: 'text-emerald-400', hex: '#34d399' },
  { color: 'text-orange-400', hex: '#fb923c' },
  { color: 'text-purple-400', hex: '#c084fc' },
  { color: 'text-red-400', hex: '#f87171' },
];

export function BuildReplay({ active, onClose }: BuildReplayProps) {
  const [isMobile, setIsMobile] = useState(false);
  const [cursorPositions, setCursorPositions] = useState<
    Record<number, { x: number; y: number; isText: boolean }>
  >({});

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const agents: AgentDef[] = useMemo(() => {
    const count = isMobile ? 7 : 18;
    return Array.from({ length: count }, (_, i) => {
      const palette = AGENT_COLORS[i % AGENT_COLORS.length];
      return {
        id: i + 1,
        color: palette.color,
        hex: palette.hex,
      };
    });
  }, [isMobile]);

  useEffect(() => {
    if (!active) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onClose();
    }
  }, [active, onClose]);

  useEffect(() => {
    if (!active) return;

    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-build-id]'));
    if (targets.length === 0) return;

    const revealedSet = new Set<string>();

    targets.forEach((el) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(16px)';
      el.style.transition = 'opacity 0.45s ease, transform 0.45s ease';
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          const buildId = el.getAttribute('data-build-id') || '';
          if (revealedSet.has(buildId)) return;

          revealedSet.add(buildId);
          const count = revealedSet.size;

          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';

          const rect = el.getBoundingClientRect();
          const isTextEl = ['H1', 'H2', 'H3', 'P', 'SPAN'].includes(el.tagName);

          setCursorPositions((prev) => {
            const next: Record<number, { x: number; y: number; isText: boolean }> = { ...prev };
            agents.forEach((agent, idx) => {
              if (idx % 3 === count % 3) {
                next[agent.id] = {
                  x: rect.left + Math.min(rect.width - 12, Math.max(12, (idx * 37) % Math.max(40, rect.width))),
                  y: rect.top + Math.min(rect.height - 12, Math.max(12, (idx * 23) % Math.max(30, rect.height))),
                  isText: isTextEl,
                };
              } else {
                next[agent.id] = {
                  x: Math.max(24, Math.min(window.innerWidth - 60, (prev[agent.id]?.x ?? window.innerWidth * 0.5) + ((idx % 2 === 0 ? 1 : -1) * 90))),
                  y: Math.max(70, Math.min(window.innerHeight - 90, (prev[agent.id]?.y ?? window.innerHeight * 0.4) + ((idx % 3 === 0 ? -1 : 1) * 65))),
                  isText: false,
                };
              }
            });
            return next;
          });

          observer.unobserve(el);
        });
      },
      { threshold: 0.15 }
    );

    targets.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      targets.forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
    };
  }, [active, agents]);

  if (!active) return null;

  return (
    <div className="fixed inset-0 z-[80] pointer-events-none select-none overflow-hidden">
      {agents.map((agent) => {
        const pos = cursorPositions[agent.id] || {
          x: (agent.id * 73) % (typeof window !== 'undefined' ? window.innerWidth - 80 : 800),
          y: 120 + ((agent.id * 47) % 400),
          isText: false,
        };
        return (
          <motion.div
            key={agent.id}
            className={`fixed top-0 left-0 ${agent.color}`}
            animate={{ x: pos.x, y: pos.y }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {pos.isText ? (
              <svg width="14" height="18" viewBox="0 0 14 18" fill="none" className="drop-shadow">
                <path d="M4 1H10M4 17H10M7 1V17" stroke={agent.hex} strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill={agent.hex} className="drop-shadow">
                <path d="M4 3L20 11L12.5 13.5L10 21L4 3Z" stroke="#09090b" strokeWidth="1.5" />
              </svg>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
