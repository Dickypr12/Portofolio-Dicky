import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  ChevronRight,
  Copy,
  Download,
  Globe,
  Mail,
  MapPin,
  Menu,
  MousePointer2,
  Phone,
  Quote,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  CERTIFICATES,
  EXPERIENCES,
  PROJECTS,
  WORKFLOW_STEPS,
  type Project,
} from './data/portfolioData';

const PORTRAIT_SRC = '/images/Potret_tanpa_background.png';

export function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const certSliderRef = useRef<HTMLDivElement>(null);
  const projectSliderRef = useRef<HTMLDivElement>(null);
  const isCertPaused = useRef(false);
  const isProjectPaused = useRef(false);
  const dragState = useRef<{ isDown: boolean; startX: number; scrollLeft: number }>({
    isDown: false,
    startX: 0,
    scrollLeft: 0,
  });
  const projDragState = useRef<{ isDown: boolean; startX: number; scrollLeft: number }>({
    isDown: false,
    startX: 0,
    scrollLeft: 0,
  });

  useEffect(() => {
    const interval = window.setInterval(() => {
      const certEl = certSliderRef.current;
      if (certEl && !isCertPaused.current) {
        if (certEl.scrollLeft + certEl.clientWidth >= certEl.scrollWidth - 2) {
          certEl.scrollLeft = 0;
        } else {
          certEl.scrollLeft += 1;
        }
      }

      const projEl = projectSliderRef.current;
      if (projEl && window.innerWidth < 768 && !isProjectPaused.current) {
        if (projEl.scrollLeft + projEl.clientWidth >= projEl.scrollWidth - 2) {
          projEl.scrollLeft = 0;
        } else {
          projEl.scrollLeft += 1;
        }
      }
    }, 25);

    return () => window.clearInterval(interval);
  }, []);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [mousePos, setMousePos] = useState({ x: -500, y: -500 });
  const [isLoading, setIsLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setLoadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsLoading(false);
          }, 220);
          return 100;
        }
        return prev + 5;
      });
    }, 45);
    return () => clearInterval(interval);
  }, []);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 500);
    const onMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      return (
        !query ||
        project.title.toLowerCase().includes(query) ||
        project.subtitle.toLowerCase().includes(query) ||
        project.stack.some((tech) => tech.toLowerCase().includes(query))
      );
    });
  }, [searchQuery]);

  const handleCopy = (label: string, value: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(value);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="min-h-screen bg-bg text-white relative">
      {/* Intro Blueprint / Wireframe Loading Screen */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="intro-loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeInOut' } }}
            className="fixed inset-0 z-[100] bg-bg flex flex-col items-center justify-center px-6"
          >
            <div className="w-full max-w-lg space-y-6 relative">
              {/* Many Animated Cursors Building the Wireframe */}
              {[
                { color: 'text-cyan-400', label: 'Hero', x: [10, 140, 220], y: [-20, 15, -5], delay: 0 },
                { color: 'text-emerald-400', label: 'Grid', x: [280, 180, 90], y: [10, 55, 25], delay: 0.1 },
                { color: 'text-amber-400', label: 'Type', x: [40, 210, 310], y: [90, 40, 80], delay: 0.15 },
                { color: 'text-violet-400', label: 'UI', x: [320, 240, 140], y: [110, 70, 100], delay: 0.2 },
                { color: 'text-rose-400', label: 'Layout', x: [150, 60, 190], y: [-10, 80, 45], delay: 0.08 },
                { color: 'text-sky-400', label: 'Motion', x: [220, 330, 260], y: [30, -15, 65], delay: 0.25 },
              ].map((c, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: c.x[0], y: c.y[0] }}
                  animate={{
                    opacity: [0, 1, 1, 0.85],
                    x: c.x,
                    y: c.y,
                  }}
                  transition={{ duration: 1.3, delay: c.delay, ease: 'easeInOut' }}
                  className={`pointer-events-none absolute z-20 flex items-center gap-1 ${c.color}`}
                >
                  <MousePointer2 className="w-4 h-4 fill-current drop-shadow" />
                  <span className="text-[9px] font-mono bg-black/70 border border-white/15 px-1.5 py-0.5 rounded">
                    {c.label}
                  </span>
                </motion.div>
              ))}

              {/* 2 Wireframe Boxes Stacked Vertically */}
              <div className="flex flex-col gap-3">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.08 }}
                  className="h-16 rounded-xl border border-accent/40 bg-accent/5 flex items-center justify-center px-4"
                >
                  <span className="font-display font-extrabold text-xl tracking-tight text-white">
                    Dicky<span className="text-accent">Prasetyo</span>
                  </span>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.22 }}
                  className="h-12 rounded-xl border border-white/15 bg-surface flex items-center justify-center px-4"
                >
                  <span className="text-xs font-bold tracking-widest uppercase text-accent">
                    Full Stack Developer
                  </span>
                </motion.div>
              </div>

              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] font-mono text-muted">
                  <span>BUILDING INTERFACE...</span>
                  <span className="text-accent font-bold">{loadProgress}%</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-surface-light overflow-hidden border border-white/10">
                  <div
                    className="h-full bg-accent transition-all duration-75"
                    style={{ width: `${loadProgress}%` }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Interactive Mouse-Follow Cyan Spotlight */}
      <div
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300 hidden md:block"
        style={{
          background: `radial-gradient(500px circle at ${mousePos.x}px ${mousePos.y}px, rgba(6, 182, 212, 0.11), transparent 65%)`,
        }}
      />

      {/* Custom 3D-style Mouse Follower */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[70] hidden md:flex items-center justify-center"
        animate={{ x: mousePos.x + 10, y: mousePos.y + 10 }}
        transition={{ type: 'spring', stiffness: 500, damping: 28, mass: 0.3 }}
      >
        <div className="w-3 h-3 rounded-full bg-accent/80 shadow-[0_0_12px_rgba(6,182,212,0.9)]" />
      </motion.div>

      {/* Top Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-accent origin-left z-[60]"
        style={{ scaleX }}
      />

      {/* Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-bg/85 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#hero" className="font-display font-extrabold text-lg tracking-tight flex items-center gap-2.5">
            <img src="/images/logo.jpg" alt="DickyPrasetyo Logo" className="w-8 h-8 rounded-lg object-cover border border-white/10" />
            <span className="animate-gradient-text">
              DickyPrasetyo
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm text-muted font-medium">
            <a href="#karya" className="hover:text-white transition-colors">Projects</a>
            <a href="#tentang" className="hover:text-white transition-colors">About</a>
            <a href="#perjalanan" className="hover:text-white transition-colors">Experience</a>
            <a href="#kontak" className="hover:text-white transition-colors">Contact</a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#kontak"
              className="hidden sm:inline-block text-xs font-semibold px-4 py-2 rounded-full border border-white/15 hover:border-accent hover:text-accent transition-all"
            >
              Hire Me
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="md:hidden p-2 rounded-lg border border-white/10 text-zinc-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-surface border-b border-white/10 px-6 py-4 space-y-3">
            {[
              { href: '#karya', label: 'Projects' },
              { href: '#tentang', label: 'About' },
              { href: '#perjalanan', label: 'Experience' },
              { href: '#kontak', label: 'Contact' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-medium text-zinc-300 hover:text-accent py-1"
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section id="hero" className="relative min-h-screen pt-24 pb-12 flex flex-col justify-between overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-25 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto w-full px-6 flex-1 flex flex-col justify-center">
          {/* Centered PORTFOLIO heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="select-none pointer-events-none mb-2 md:mb-0"
          >
            <h1 data-build-id="hero-title" className="font-display font-extrabold text-[7.5vw] sm:text-[8vw] md:text-[7.5vw] lg:text-[84px] xl:text-[98px] leading-[0.9] tracking-tight animate-gradient-text uppercase text-left md:text-center">
              PORTFOLIO
            </h1>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center -mt-2 md:-mt-8 relative z-10">
            {/* Left Info */}
            <motion.div
              data-build-id="hero-info"
              initial={{ opacity: 0, x: -28 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="md:col-span-6 space-y-5 relative z-20"
            >
              <div>
                <p className="font-serif-italic italic text-3xl md:text-4xl animate-gradient-text mb-1">Hi, I'm</p>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl xl:text-6xl tracking-tight animate-gradient-text uppercase">
                  Dicky Prasetyo
                </h2>
              </div>

              <div className="space-y-2">
                <p className="text-accent font-bold tracking-widest text-xs md:text-sm uppercase">
                  FULL STACK DEVELOPER
                </p>
                <p className="text-base md:text-lg text-slate-300 max-w-lg leading-relaxed">
                  Architecting Reliable &amp; Scalable Web Applications.
                  <br />
                  Delivering end-to-end digital solutions with clean architecture, intuitive interfaces, and production-grade performance.
                </p>
              </div>

              <div className="pt-2 space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#karya"
                    className="inline-flex items-center gap-2 bg-accent hover:bg-cyan-400 text-black font-semibold text-sm px-6 py-3 rounded-md transition-all shadow-lg shadow-accent/20 hover:scale-[1.03]"
                  >
                    <span>Explore Projects</span>
                    <ChevronRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#kontak"
                    className="inline-flex items-center gap-2 border border-white/15 hover:border-accent text-white hover:text-accent font-semibold text-sm px-5 py-3 rounded-md transition-all"
                  >
                    <span>Contact Me</span>
                  </a>
                </div>
                <div>
                  <a
                    href="/CV_Dicky_Prasetyo.pdf"
                    download="CV_Dicky_Prasetyo.pdf"
                    className="inline-flex items-center gap-2 border border-accent/50 hover:bg-accent hover:text-black text-accent font-semibold text-sm px-5 py-2.5 rounded-md transition-all"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download CV (PDF)</span>
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Center Portrait — Clean cutout */}
            <motion.div
              data-build-id="hero-portrait"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="md:col-span-4 flex justify-center relative z-10 md:translate-x-2"
            >
              <div className="relative w-72 h-96 sm:w-80 sm:h-[430px] md:w-[430px] md:h-[580px] flex items-end justify-center">
                <div className="absolute bottom-10 w-64 h-64 rounded-full bg-accent/20 blur-3xl pointer-events-none" />
                <img
                  src={PORTRAIT_SRC}
                  alt="Dicky Prasetyo"
                  className="relative w-full h-full object-contain object-bottom drop-shadow-[0_20px_35px_rgba(0,0,0,0.9)]"
                  style={{
                    maskImage: 'linear-gradient(to bottom, black 74%, transparent 100%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, black 74%, transparent 100%)',
                  }}
                />
              </div>
            </motion.div>

            {/* Right Tagline */}
            <motion.div
              initial={{ opacity: 0, x: 28 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="md:col-span-2 flex flex-col md:items-end justify-center space-y-3 text-left md:text-right"
            >
              <div className="w-10 h-10 rounded-full border border-accent/30 bg-accent/10 flex items-center justify-center text-accent">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Clean Architecture.</p>
                <p className="text-xs text-muted">End-to-End Execution.</p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Hero Bottom Bar */}
        <div className="max-w-7xl mx-auto w-full px-6 pt-8 flex flex-wrap items-center justify-between gap-4 text-[11px] tracking-widest uppercase text-muted border-t border-white/5">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span>BEKASI, WEST JAVA</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>FULL STACK DEVELOPER</span>
          </div>
        </div>
      </section>

      {/* SECTION 01: FEATURED PROJECTS */}
      <section id="karya" className="py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 relative"
          >
            <motion.div
              initial={{ opacity: 0, x: -30, y: 10 }}
              whileInView={{ opacity: [0, 1, 1, 0], x: [-30, 120, 260, 320], y: [10, -12, 6, 0] }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 2.2, ease: 'easeInOut' }}
              className="pointer-events-none hidden md:flex items-center gap-1.5 absolute -top-7 left-0 z-20 text-cyan-400"
            >
              <MousePointer2 className="w-4 h-4 fill-current" />
              <span className="text-[10px] font-mono bg-cyan-500/20 border border-cyan-400/40 px-2 py-0.5 rounded-full text-cyan-300">
                Building Projects...
              </span>
            </motion.div>
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-accent mb-2">01 / FEATURED PROJECTS</p>
              <h2 data-build-id="projects-heading" className="font-display font-extrabold text-3xl md:text-5xl uppercase tracking-tight">
                <span className="animate-gradient-text">SELECTED PROJECTS.</span>
              </h2>
            </div>
            <a
              href="https://github.com/dickyprasetyo120502-code"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-muted hover:text-accent transition-colors"
            >
              <span>VIEW GITHUB</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Search Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-white/10">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted">
              Web Applications
            </p>

            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search project or stack..."
                className="w-full bg-surface-light border border-white/10 rounded-full pl-9 pr-4 py-1.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-accent transition-colors"
              />
            </div>
          </div>

          {/* 2x2 Project Grid — Full Screenshot with Hover Expand */}
          {filteredProjects.length === 0 ? (
            <div className="text-center py-16 border border-dashed border-white/10 rounded-2xl">
              <p className="text-sm text-muted">No projects matched "{searchQuery}".</p>
            </div>
          ) : (
            <div
              ref={projectSliderRef}
              onMouseEnter={() => { isProjectPaused.current = true; }}
              onMouseLeave={() => {
                isProjectPaused.current = false;
                projDragState.current.isDown = false;
              }}
              onMouseDown={(e) => {
                const el = projectSliderRef.current;
                if (!el) return;
                projDragState.current = {
                  isDown: true,
                  startX: e.pageX - el.offsetLeft,
                  scrollLeft: el.scrollLeft,
                };
              }}
              onMouseUp={() => {
                projDragState.current.isDown = false;
              }}
              onMouseMove={(e) => {
                const el = projectSliderRef.current;
                if (!el || !projDragState.current.isDown) return;
                e.preventDefault();
                const x = e.pageX - el.offsetLeft;
                const walk = (x - projDragState.current.startX) * 1.5;
                el.scrollLeft = projDragState.current.scrollLeft - walk;
              }}
              onTouchStart={() => { isProjectPaused.current = true; }}
              onTouchEnd={() => {
                window.setTimeout(() => { isProjectPaused.current = false; }, 1500);
              }}
              className="flex overflow-x-auto gap-4 pb-4 cursor-grab active:cursor-grabbing select-none md:cursor-auto md:select-auto md:grid md:grid-cols-2 md:gap-8 md:overflow-visible md:pb-0"
            >
              {filteredProjects.map((project, index) => (
                <motion.article
                  key={project.id}
                  data-build-id={`project-${project.id}`}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setSelectedProject(project)}
                  className="snap-start shrink-0 w-[85vw] sm:w-[75vw] md:w-auto group cursor-pointer bg-surface border border-white/10 rounded-2xl overflow-hidden hover:border-accent/60 hover:shadow-[0_20px_40px_rgba(6,182,212,0.12)] transition-all duration-300"
                >
                  <div className="aspect-[16/10] bg-slate-950 relative overflow-hidden p-2">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-contain rounded-lg group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-bg/90 via-transparent to-black/30" />
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-md bg-black/75 backdrop-blur border border-white/10 text-[10px] font-semibold uppercase tracking-wider text-accent">
                        Web App
                      </span>
                      <span className="px-2.5 py-1 rounded-md bg-black/75 backdrop-blur text-[11px] text-slate-300 font-mono">
                        {project.domain}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex items-center justify-between border-t border-white/5">
                    <div className="flex items-center gap-4">
                      <span className="font-display font-extrabold text-3xl text-accent">{project.number}</span>
                      <div>
                        <h3 className="font-display font-bold text-lg uppercase tracking-tight group-hover:text-accent transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-xs text-muted">{project.subtitle}</p>
                      </div>
                    </div>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Visit ${project.title}`}
                      className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white group-hover:bg-accent group-hover:text-black group-hover:border-accent transition-all"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 02: ABOUT & PROCESS */}
      <section id="tentang" className="py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 relative"
          >
            <motion.div
              initial={{ opacity: 0, x: -30, y: 10 }}
              whileInView={{ opacity: [0, 1, 1, 0], x: [-20, 140, 280, 340], y: [8, -10, 4, 0] }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 2.2, ease: 'easeInOut' }}
              className="pointer-events-none hidden md:flex items-center gap-1.5 absolute -top-7 left-0 z-20 text-emerald-400"
            >
              <MousePointer2 className="w-4 h-4 fill-current" />
              <span className="text-[10px] font-mono bg-emerald-500/20 border border-emerald-400/40 px-2 py-0.5 rounded-full text-emerald-300">
                Crafting Stack...
              </span>
            </motion.div>
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-widest uppercase text-accent mb-2">
                02 / ABOUT &amp; PROCESS
              </p>
              <h2 className="font-display font-extrabold text-3xl md:text-5xl uppercase tracking-tight leading-tight">
                <span className="animate-gradient-text">TURNING IDEAS INTO</span>
                <br />
                <span className="animate-gradient-text">REAL PRODUCTS.</span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base text-slate-300 leading-relaxed">
                Full Stack Developer who builds web applications end-to-end: from UI/UX planning and frontend
                engineering to REST APIs, authentication, and PostgreSQL/Supabase databases.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            {/* Col 1: Education & Skills */}
            <div data-build-id="about-skills" className="lg:col-span-4 bg-surface border border-white/10 rounded-2xl p-6 space-y-6 relative">
              <motion.div
                initial={{ opacity: 0, x: 0, y: 0 }}
                whileInView={{ opacity: [0, 1, 1, 0], x: [10, 90, 140, 180], y: [-10, 20, 60, 80] }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 2.4, ease: 'easeInOut' }}
                className="pointer-events-none hidden md:flex items-center gap-1 absolute top-2 left-2 z-20 text-sky-400"
              >
                <MousePointer2 className="w-3.5 h-3.5 fill-current" />
                <span className="text-[9px] font-mono bg-sky-500/20 border border-sky-400/40 px-1.5 py-0.5 rounded text-sky-300">
                  Editing Box
                </span>
              </motion.div>
              <h3 className="text-xs font-bold tracking-widest uppercase text-white border-b border-white/10 pb-3">
                EDUCATION &amp; SKILLS
              </h3>

              <div className="space-y-4">
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <p className="text-sm font-semibold text-white">Universitas Terbuka</p>
                    <p className="text-xs text-muted">Information Systems (2024 – Present)</p>
                  </div>
                  <span className="text-[11px] text-accent font-medium shrink-0">S1</span>
                </div>

                <div className="flex justify-between items-start gap-2">
                  <div>
                    <p className="text-sm font-semibold text-white">SMAN 2 Babelan</p>
                    <p className="text-xs text-muted">Senior High School (2016 – 2019)</p>
                  </div>
                  <span className="text-[11px] text-slate-500 shrink-0">SMA</span>
                </div>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-white/10">
                <p className="text-[11px] font-semibold tracking-widest uppercase text-muted">
                  CORE TECH STACK
                </p>
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                  {[
                    { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
                    { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
                    { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
                    { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
                    { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
                    { name: 'Golang', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original-wordmark.svg' },
                    { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
                    { name: 'PHP', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg' },
                    { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
                    { name: 'Supabase', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg' },
                    { name: 'Postman', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg' },
                    { name: 'DBeaver', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dbeaver/dbeaver-original.svg' },
                  ].map((tech) => (
                    <div
                      key={tech.name}
                      title={tech.name}
                      className="flex flex-col items-center justify-center gap-1 bg-surface-light/70 border border-white/5 hover:border-accent/40 rounded-lg p-1.5 transition-colors"
                    >
                      <img src={tech.icon} alt={tech.name} className="w-5 h-5 object-contain" />
                      <span className="text-[9px] text-slate-300 truncate w-full text-center">{tech.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Col 2: Engineering Process (Clean Static List) */}
            <div data-build-id="about-process" className="lg:col-span-5 bg-surface border border-white/10 rounded-2xl p-6 space-y-5">
              <div className="border-b border-white/10 pb-3">
                <h3 className="text-xs font-bold tracking-widest uppercase text-white">ENGINEERING PROCESS</h3>
              </div>

              <div className="space-y-4">
                {WORKFLOW_STEPS.map((step, index) => (
                  <motion.div
                    key={step.num}
                    initial={{ opacity: 0, x: -24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: index * 0.18 }}
                    className="flex gap-4"
                  >
                    <span className="font-display font-bold text-sm text-accent pt-0.5">{step.num}</span>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-white">{step.title}</h4>
                      <p className="text-xs text-muted mt-0.5 leading-relaxed">{step.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Col 3: Quote Card */}
            <div data-build-id="about-quote" className="lg:col-span-3 rounded-2xl p-6 flex flex-col justify-between animate-gradient-bg border border-accent/25 relative">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: [0, 1, 1, 0], x: [80, 20, 60, 100], y: [120, 60, 20, 0] }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 2.5, ease: 'easeInOut', delay: 0.3 }}
                className="pointer-events-none hidden md:flex items-center gap-1 absolute top-3 left-3 z-20 text-amber-400"
              >
                <MousePointer2 className="w-3.5 h-3.5 fill-current" />
                <span className="text-[9px] font-mono bg-amber-500/20 border border-amber-400/40 px-1.5 py-0.5 rounded text-amber-300">
                  Styling Text
                </span>
              </motion.div>
              <div className="text-accent/60">
                <Quote className="w-8 h-8" />
              </div>

              <div className="my-8 space-y-3">
                <p className="font-display font-bold text-xl md:text-2xl leading-snug text-white">
                  Precision in architecture,
                  <br />
                  clarity in code, and
                  <br />
                  purpose in every product.
                </p>
                <p className="font-serif-italic italic text-lg text-accent">— Dicky Prasetyo</p>
              </div>

              <div className="pt-4 border-t border-white/10">
                <p className="text-[10px] tracking-widest uppercase text-slate-400">
                  CRAFTING SCALABLE
                  <br />
                  DIGITAL SOLUTIONS.
                </p>
              </div>
            </div>
          </motion.div>

          {/* CERTIFICATES HORIZONTAL SLIDER */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="mt-14 pt-10 border-t border-white/10"
          >
            <div className="flex items-center justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-semibold tracking-widest uppercase text-accent mb-1">
                  CERTIFICATIONS &amp; TRAINING
                </p>
                <h3 className="font-display font-bold text-xl md:text-2xl text-white">
                  Verified Certificates
                </h3>
              </div>
              <span className="text-[11px] text-muted hidden sm:inline">
                Geser / Tarik ke kiri atau kanan →
              </span>
            </div>

            <div
              ref={certSliderRef}
              onMouseEnter={() => { isCertPaused.current = true; }}
              onMouseLeave={() => {
                isCertPaused.current = false;
                dragState.current.isDown = false;
              }}
              onMouseDown={(e) => {
                const el = certSliderRef.current;
                if (!el) return;
                dragState.current = {
                  isDown: true,
                  startX: e.pageX - el.offsetLeft,
                  scrollLeft: el.scrollLeft,
                };
              }}
              onMouseUp={() => {
                dragState.current.isDown = false;
              }}
              onMouseMove={(e) => {
                const el = certSliderRef.current;
                if (!el || !dragState.current.isDown) return;
                e.preventDefault();
                const x = e.pageX - el.offsetLeft;
                const walk = (x - dragState.current.startX) * 1.5;
                el.scrollLeft = dragState.current.scrollLeft - walk;
              }}
              onTouchStart={() => { isCertPaused.current = true; }}
              onTouchEnd={() => {
                window.setTimeout(() => { isCertPaused.current = false; }, 1500);
              }}
              className="flex gap-5 overflow-x-auto pb-4 cursor-grab active:cursor-grabbing select-none"
            >
              {CERTIFICATES.map((cert) => (
                <div
                  key={cert.id}
                  className="snap-start shrink-0 w-[290px] sm:w-[340px] rounded-2xl bg-surface/80 border border-white/10 overflow-hidden hover:border-accent/40 transition-colors flex flex-col"
                >
                  <div className="aspect-[16/10] w-full bg-white/5 relative overflow-hidden flex items-center justify-center">
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        const fallback = e.currentTarget.nextElementSibling as HTMLElement | null;
                        if (fallback) fallback.style.display = 'flex';
                      }}
                    />
                    <div className="hidden flex-col items-center justify-center text-center p-4 gap-2 text-muted">
                      <Award className="w-8 h-8 text-accent/60" />
                      <span className="text-[11px]">
                        Upload foto sertifikat ke <code className="text-white/80">public{cert.image}</code>
                      </span>
                    </div>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-medium text-accent mb-1">{cert.issuer}</p>
                      <h4 className="text-sm font-semibold text-white leading-snug">{cert.title}</h4>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[11px]">
                      <span className="text-muted">{cert.date}</span>
                      {cert.link && (
                        <a
                          href={cert.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-accent hover:underline font-medium"
                        >
                          Certificate <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 03: CAREER & EXPERIENCE */}
      <section id="perjalanan" className="py-24 border-t border-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="mb-12 relative"
          >
            <motion.div
              initial={{ opacity: 0, x: -30, y: 10 }}
              whileInView={{ opacity: [0, 1, 1, 0], x: [-20, 140, 280, 340], y: [8, -10, 4, 0] }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 2.2, ease: 'easeInOut' }}
              className="pointer-events-none hidden md:flex items-center gap-1.5 absolute -top-7 left-0 z-20 text-violet-400"
            >
              <MousePointer2 className="w-4 h-4 fill-current" />
              <span className="text-[10px] font-mono bg-violet-500/20 border border-violet-400/40 px-2 py-0.5 rounded-full text-violet-300">
                Mapping Journey...
              </span>
            </motion.div>
            <p className="text-xs font-semibold tracking-widest uppercase text-accent mb-2">03 / CAREER &amp; EXPERIENCE</p>
            <h2 data-build-id="journey-heading" className="font-display font-extrabold text-3xl md:text-5xl uppercase tracking-tight">
              <span className="animate-gradient-text">CAREER &amp; EXPERIENCE.</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-6">
              {EXPERIENCES.map((exp, idx) => (
                <motion.div
                  key={exp.company}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className={`grid grid-cols-1 sm:grid-cols-12 gap-4 ${
                    idx < EXPERIENCES.length - 1 ? 'pb-6 border-b border-white/10' : ''
                  }`}
                >
                  <div className={`sm:col-span-4 text-xs font-mono pt-1 ${exp.highlight ? 'text-accent' : 'text-muted'}`}>
                    {exp.period}
                  </div>
                  <div className="sm:col-span-8">
                    <h3 className="text-lg font-bold text-white">{exp.role}</h3>
                    <p className="text-xs font-semibold text-slate-400 mb-2">{exp.company}</p>
                    <p className="text-xs text-muted leading-relaxed">{exp.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-4 hidden lg:flex justify-center relative"
            >
              <div className="relative w-80 h-[440px] xl:w-96 xl:h-[500px] flex items-end justify-center">
                <div className="absolute bottom-8 w-64 h-64 rounded-full bg-accent/15 blur-3xl pointer-events-none" />
                <img
                  src={PORTRAIT_SRC}
                  alt="Dicky Prasetyo"
                  className="relative w-full h-full object-contain object-bottom drop-shadow-[0_20px_35px_rgba(0,0,0,0.9)]"
                  style={{
                    maskImage: 'linear-gradient(to bottom, black 74%, transparent 100%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, black 74%, transparent 100%)',
                  }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 04: CONTACT */}
      <section id="kontak" className="py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
          >
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold tracking-widest uppercase text-accent">04 / GET IN TOUCH</p>
              <h2 data-build-id="contact-heading" className="font-display font-extrabold text-3xl sm:text-4xl md:text-6xl uppercase tracking-tight leading-[0.95]">
                <span className="animate-gradient-text">LET'S BUILD</span>
                <br />
                <span className="animate-gradient-text">SOMETHING GREAT.</span>
              </h2>
              <p className="text-base text-slate-300 max-w-md leading-relaxed">
                Open to Full Stack Developer roles, freelance projects, and web engineering collaborations. Let's talk!
              </p>
              <div>
                <a
                  href="https://wa.me/6285880462647"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-accent hover:bg-cyan-400 text-black font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-md transition-all shadow-lg shadow-accent/20 hover:scale-[1.03]"
                >
                  <span>MESSAGE ON WHATSAPP</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-3">
              <a
                href="mailto:dickyprasetyo120502@gmail.com"
                className="flex items-center gap-4 p-4 rounded-xl bg-surface border border-white/10 hover:border-accent/50 transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-surface-light flex items-center justify-center text-accent">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-muted">EMAIL</p>
                  <p className="text-sm font-medium text-white truncate group-hover:text-accent transition-colors">
                    dickyprasetyo120502@gmail.com
                  </p>
                </div>
                <button
                  type="button"
                  onClick={(e) => handleCopy('email', 'dickyprasetyo120502@gmail.com', e)}
                  title="Salin email"
                  className="p-2 rounded-lg hover:bg-white/10 text-muted hover:text-accent transition-colors"
                >
                  {copiedField === 'email' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </a>

              <a
                href="https://github.com/dickyprasetyo120502-code"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-surface border border-white/10 hover:border-accent/50 transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-surface-light flex items-center justify-center text-accent">
                  <Globe className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-muted">GITHUB</p>
                  <p className="text-sm font-medium text-white truncate group-hover:text-accent transition-colors">
                    github.com/dickyprasetyo120502-code
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-accent" />
              </a>

              <a
                href="https://www.linkedin.com/in/dicky-prasetyoo"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-surface border border-white/10 hover:border-accent/50 transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-surface-light flex items-center justify-center text-accent">
                  <Briefcase className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-muted">LINKEDIN</p>
                  <p className="text-sm font-medium text-white truncate group-hover:text-accent transition-colors">
                    linkedin.com/in/dicky-prasetyoo
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-accent" />
              </a>

              <a
                href="https://wa.me/6285880462647"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-surface border border-white/10 hover:border-accent/50 transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-surface-light flex items-center justify-center text-accent">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-muted">PHONE / WHATSAPP</p>
                  <p className="text-sm font-medium text-white truncate group-hover:text-accent transition-colors">
                    +62 858-8046-2647
                  </p>
                </div>
                <button
                  type="button"
                  onClick={(e) => handleCopy('phone', '085880462647', e)}
                  title="Salin nomor"
                  className="p-2 rounded-lg hover:bg-white/10 text-muted hover:text-accent transition-colors"
                >
                  {copiedField === 'phone' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-surface border border-white/10">
                <div className="w-10 h-10 rounded-lg bg-surface-light flex items-center justify-center text-accent">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-muted">LOCATION</p>
                  <p className="text-sm font-medium text-white">Bekasi, West Java, Indonesia</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
          <div className="font-display font-extrabold text-lg tracking-tight flex items-center gap-2.5">
            <img src="/images/logo.jpg" alt="DickyPrasetyo Logo" className="w-8 h-8 rounded-lg object-cover border border-white/10" />
            <span className="animate-gradient-text">
              DickyPrasetyo
            </span>
          </div>
          <p>© 2026 Dicky Prasetyo. All rights reserved.</p>
        </div>
      </footer>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
            className="bg-surface border border-white/15 rounded-2xl max-w-lg w-full p-6 space-y-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-bold text-accent uppercase tracking-widest">
                  {selectedProject.number} • Web App
                </span>
                <h3 className="font-display font-extrabold text-2xl uppercase mt-1">{selectedProject.title}</h3>
                <p className="text-xs text-muted">{selectedProject.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="p-2 rounded-lg border border-white/10 text-muted hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-xl overflow-hidden border border-white/10 bg-slate-950 p-2">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-52 object-contain"
              />
            </div>

            <div className="p-4 rounded-xl bg-bg border border-white/10 space-y-2">
              <p className="text-xs font-semibold text-accent">{selectedProject.tagline}</p>
              <p className="text-sm text-slate-300 leading-relaxed">{selectedProject.description}</p>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-muted mb-2">Tech Stack</p>
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md bg-surface-light border border-white/10 text-xs text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2 border-t border-white/10">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-muted hover:text-white"
              >
                Close
              </button>
              <a
                href={selectedProject.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-accent hover:bg-cyan-400 text-black font-bold text-xs px-5 py-2.5 rounded-lg transition-all"
              >
                <span>Visit Live Site</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>
      )}

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-accent text-black shadow-lg shadow-accent/25 flex items-center justify-center hover:bg-cyan-400 transition-all cursor-pointer"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}

export default App;
