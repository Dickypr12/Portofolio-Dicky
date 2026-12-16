import { useEffect, useRef, useState } from 'react';

export interface BuildIntroProps {
  active: boolean;
  onComplete: () => void;
}

interface TargetItem {
  el: HTMLElement;
  docX: number;
  docY: number;
  width: number;
  height: number;
  isPureText: boolean;
  isHeading: boolean;
  originalText: string;
  originalHtml: string;
  typedChars: number;
  state: 'pending' | 'claimed' | 'done';
}

interface AgentState {
  id: number;
  hex: string;
  x: number;
  y: number;
  startX: number;
  startY: number;
  ctrlX: number;
  ctrlY: number;
  targetIdx: number | null;
  progress: number;
  phase: 'idle' | 'moving' | 'building';
  buildTimer: number;
  isText: boolean;
}

interface SelectionBox {
  id: number;
  left: number;
  top: number;
  width: number;
  height: number;
  color: string;
}

const AGENT_HEX = [
  '#f472b6',
  '#22d3ee',
  '#facc15',
  '#34d399',
  '#fb923c',
  '#c084fc',
  '#f87171',
];

const OUTLINE_COLORS = ['#3b82f6', '#ef4444', '#10b981'];

const clamp = (val: number, min: number, max: number) => Math.max(min, Math.min(max, val));
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export function BuildIntro({ active, onComplete }: BuildIntroProps) {
  const [fadingOut, setFadingOut] = useState(false);
  const [renderAgents, setRenderAgents] = useState<
    Array<{ id: number; hex: string; x: number; y: number; isText: boolean }>
  >([]);
  const [selectionBoxes, setSelectionBoxes] = useState<SelectionBox[]>([]);

  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (!active) {
      document.documentElement.classList.remove('intro-pending');
      return;
    }

    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-build], [data-build-id]'));
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || els.length === 0) {
      document.documentElement.classList.remove('intro-pending');
      els.forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      onCompleteRef.current();
      return;
    }

    // Stage 0: Measure & empty/hide all targets before removing intro-pending
    const targets: TargetItem[] = els.map((el) => {
      const rect = el.getBoundingClientRect();
      const isHeading = ['H1', 'H2', 'H3'].includes(el.tagName);
      const isPureText = ['H1', 'H2', 'H3', 'P'].includes(el.tagName) && el.children.length === 0;
      const originalText = el.textContent || '';
      const originalHtml = el.innerHTML;

      if (isPureText) {
        el.style.minHeight = `${Math.max(18, Math.round(rect.height))}px`;
        el.textContent = '';
      } else {
        el.style.transition = 'none';
        el.style.opacity = '0';
        el.style.transform = 'translateY(14px)';
      }

      return {
        el,
        docX: rect.left + window.scrollX,
        docY: rect.top + window.scrollY,
        width: rect.width,
        height: rect.height,
        isPureText,
        isHeading,
        originalText,
        originalHtml,
        typedChars: 0,
        state: 'pending',
      };
    });

    // Reveal the blank dark canvas now that all elements are emptied/hidden
    document.documentElement.classList.remove('intro-pending');

    requestAnimationFrame(() => {
      targets.forEach((t) => {
        if (!t.isPureText) {
          t.el.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
        }
      });
    });

    const isMobile = window.innerWidth < 768;
    const activeCount = isMobile ? 3 : 5;
    const agents: AgentState[] = Array.from({ length: activeCount }, (_, i) => ({
      id: i + 1,
      hex: AGENT_HEX[i % AGENT_HEX.length],
      x: 80 + i * 70,
      y: 120 + (i % 3) * 45,
      startX: 80 + i * 70,
      startY: 120,
      ctrlX: 120,
      ctrlY: 100,
      targetIdx: null,
      progress: 0,
      phase: 'idle',
      buildTimer: 0,
      isText: false,
    }));

    let rafId = 0;
    let lastTime = performance.now();
    let lastScrollY = window.scrollY;
    let smoothedVelocity = 0;
    let lastUserScrollTime = 0;
    let isFinished = false;

    const restoreAll = () => {
      targets.forEach((t) => {
        t.state = 'done';
        if (t.isPureText) {
          t.el.innerHTML = t.originalHtml;
          t.el.style.minHeight = '';
        } else {
          t.el.style.opacity = '1';
          t.el.style.transform = 'none';
        }
      });
    };

    const finishAll = () => {
      if (isFinished) return;
      isFinished = true;
      restoreAll();
      setSelectionBoxes([]);
      setFadingOut(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.setTimeout(() => {
        onCompleteRef.current();
      }, 350);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        finishAll();
      }
    };

    const onUserInput = () => {
      lastUserScrollTime = performance.now();
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('wheel', onUserInput, { passive: true });
    window.addEventListener('touchstart', onUserInput, { passive: true });

    const pickNextTarget = (): number | null => {
      const vh = window.innerHeight;
      const sy = window.scrollY;
      const nearTop = sy - vh * 0.2;
      const nearBottom = sy + vh * 1.2;

      let bestIdx: number | null = null;
      let bestDist = Infinity;

      for (let i = 0; i < targets.length; i++) {
        if (targets[i].state !== 'pending') continue;
        const ty = targets[i].docY;
        if (ty >= nearTop && ty <= nearBottom) {
          const dist = Math.abs(ty - (sy + vh * 0.4));
          if (dist < bestDist) {
            bestDist = dist;
            bestIdx = i;
          }
        }
      }

      if (bestIdx !== null) return bestIdx;

      for (let i = 0; i < targets.length; i++) {
        if (targets[i].state === 'pending') return i;
      }

      return null;
    };

    const tick = (now: number) => {
      if (isFinished) return;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const currentScrollY = window.scrollY;
      const rawVelocity = dt > 0 ? Math.abs(currentScrollY - lastScrollY) / dt : 0;
      lastScrollY = currentScrollY;
      smoothedVelocity = smoothedVelocity * 0.82 + rawVelocity * 0.18;
      const timeScale = clamp(1 + smoothedVelocity / 400, 1, 6);

      const userRecentlyScrolled = now - lastUserScrollTime < 1500;

      if (!userRecentlyScrolled) {
        const activeTarget = agents.find((a) => a.targetIdx !== null);
        const focusIdx = activeTarget?.targetIdx ?? targets.findIndex((t) => t.state !== 'done');
        if (focusIdx !== -1 && targets[focusIdx]) {
          const desiredY = Math.max(0, targets[focusIdx].docY - window.innerHeight * 0.4);
          const diff = desiredY - window.scrollY;
          if (Math.abs(diff) > 2) {
            window.scrollBy(0, diff * Math.min(1, dt * 3.2 * timeScale));
          }
        }
      }

      const activeBoxes: SelectionBox[] = [];

      agents.forEach((agent) => {
        if (agent.phase === 'idle') {
          const nextIdx = pickNextTarget();
          if (nextIdx !== null) {
            targets[nextIdx].state = 'claimed';
            const t = targets[nextIdx];
            const rect = t.el.getBoundingClientRect();
            t.docX = rect.left + window.scrollX;
            t.docY = rect.top + window.scrollY;
            t.width = rect.width;
            t.height = rect.height;

            const destX = t.docX + t.width * 0.5;
            const destY = t.docY + t.height * 0.5;

            agent.targetIdx = nextIdx;
            agent.startX = agent.x;
            agent.startY = agent.y;
            agent.ctrlX = (agent.x + destX) * 0.5 + (agent.id % 2 === 0 ? 55 : -55);
            agent.ctrlY = Math.min(agent.y, destY) - 45;
            agent.progress = 0;
            agent.phase = 'moving';
            agent.isText = t.isPureText;
          }
        } else if (agent.phase === 'moving' && agent.targetIdx !== null) {
          const t = targets[agent.targetIdx];
          const destX = t.docX + t.width * 0.5;
          const destY = t.docY + t.height * 0.5;

          agent.progress = Math.min(1, agent.progress + dt * 2.6 * timeScale);
          const e = easeOutCubic(agent.progress);
          const inv = 1 - e;

          agent.x = inv * inv * agent.startX + 2 * inv * e * agent.ctrlX + e * e * destX;
          agent.y = inv * inv * agent.startY + 2 * inv * e * agent.ctrlY + e * e * destY;

          if (agent.progress >= 1) {
            agent.phase = 'building';
            agent.buildTimer = 0;
            if (!t.isPureText) {
              t.el.style.opacity = '1';
              t.el.style.transform = 'translateY(0)';
            }
          }
        } else if (agent.phase === 'building' && agent.targetIdx !== null) {
          const t = targets[agent.targetIdx];
          agent.buildTimer += dt * timeScale;

          activeBoxes.push({
            id: agent.targetIdx,
            left: t.docX - window.scrollX,
            top: t.docY - window.scrollY,
            width: Math.round(t.width),
            height: Math.round(t.height),
            color: OUTLINE_COLORS[agent.targetIdx % OUTLINE_COLORS.length],
          });

          if (t.isPureText) {
            // Typewriter character-by-character (faster for headings)
            const charsPerSec = t.isHeading ? 48 : 34;
            t.typedChars = Math.min(t.originalText.length, t.typedChars + dt * charsPerSec * timeScale);
            const count = Math.floor(t.typedChars);
            t.el.textContent = t.originalText.slice(0, count);

            if (count >= t.originalText.length) {
              t.el.innerHTML = t.originalHtml;
              t.el.style.minHeight = '';
              t.state = 'done';
              agent.targetIdx = null;
              agent.phase = 'idle';
            }
          } else if (agent.buildTimer >= 0.25) {
            t.state = 'done';
            agent.targetIdx = null;
            agent.phase = 'idle';
          }
        }
      });

      setSelectionBoxes(activeBoxes);
      setRenderAgents(
        agents.map((a) => ({
          id: a.id,
          hex: a.hex,
          x: a.x - window.scrollX,
          y: a.y - window.scrollY,
          isText: a.isText,
        }))
      );

      if (targets.every((t) => t.state === 'done')) {
        finishAll();
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('wheel', onUserInput);
      window.removeEventListener('touchstart', onUserInput);
      document.documentElement.classList.remove('intro-pending');
      restoreAll();
    };
  }, [active]);

  if (!active) return null;

  return (
    <div
      className={`fixed inset-0 z-[80] pointer-events-none select-none overflow-hidden transition-opacity duration-300 ${
        fadingOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Plain Selection Boxes (no text/size badge) */}
      {selectionBoxes.map((box) => (
        <div
          key={box.id}
          style={{
            transform: `translate3d(${box.left}px, ${box.top}px, 0)`,
            width: box.width,
            height: box.height,
            borderColor: box.color,
          }}
          className="fixed top-0 left-0 border border-dashed"
        >
          <span className="absolute -top-1 -left-1 w-2 h-2 bg-white border" style={{ borderColor: box.color }} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-white border" style={{ borderColor: box.color }} />
          <span className="absolute -bottom-1 -left-1 w-2 h-2 bg-white border" style={{ borderColor: box.color }} />
          <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-white border" style={{ borderColor: box.color }} />
        </div>
      ))}

      {/* Clean Colored Cursors (no labels) */}
      {renderAgents.map((agent) => (
        <div
          key={agent.id}
          className="fixed top-0 left-0"
          style={{
            transform: `translate3d(${agent.x}px, ${agent.y}px, 0)`,
          }}
        >
          {agent.isText ? (
            <svg width="14" height="18" viewBox="0 0 14 18" fill="none" className="drop-shadow">
              <path d="M4 1H10M4 17H10M7 1V17" stroke={agent.hex} strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill={agent.hex} className="drop-shadow">
              <path d="M4 3L20 11L12.5 13.5L10 21L4 3Z" stroke="#09090b" strokeWidth="1.5" />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}
