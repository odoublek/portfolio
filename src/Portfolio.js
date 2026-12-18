import React, { useRef, useEffect, useState, useCallback } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useMotionValue,
} from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  Code,
  TrendingUp,
  Coffee,
  Database,
  Cpu,
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  MapPin,
  Globe,
  ExternalLink,
  Lock,
  Briefcase,
  Bot,
  Layers,
  Server,
  Rocket,
  Check,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Cursor spotlight — big soft glow that trails the pointer          */
/* ------------------------------------------------------------------ */
const CursorGlow = () => {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const el = ref.current;
    let raf = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let tx = x;
    let ty = y;

    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const loop = () => {
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      if (el) el.style.transform = `translate3d(${x - 250}px, ${y - 250}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[2] hidden h-[500px] w-[500px] rounded-full opacity-60 mix-blend-screen [@media(pointer:fine)]:block"
      style={{
        background:
          "radial-gradient(circle, rgba(139,92,246,0.15), rgba(217,70,239,0.06) 40%, transparent 70%)",
      }}
    />
  );
};

/* ------------------------------------------------------------------ */
/*  Animated aurora background                                        */
/* ------------------------------------------------------------------ */
const Aurora = () => (
  <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
    <div className="absolute -left-40 -top-40 h-[560px] w-[560px] rounded-full bg-indigo-600/25 blur-[120px] animate-aurora-1" />
    <div className="absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-fuchsia-600/20 blur-[130px] animate-aurora-2" />
    <div className="absolute bottom-[-160px] left-1/3 h-[520px] w-[520px] rounded-full bg-violet-600/20 blur-[140px] animate-aurora-3" />
    <div className="absolute inset-0 dotgrid opacity-60" />
    <div className="absolute inset-0 bg-gradient-to-b from-ink-950/40 via-transparent to-ink-950" />
  </div>
);

/* ------------------------------------------------------------------ */
/*  Reveal-on-scroll wrapper                                          */
/* ------------------------------------------------------------------ */
const Reveal = ({ children, delay = 0, y = 22, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

/* ------------------------------------------------------------------ */
/*  Magnetic button — pulls toward the cursor                        */
/* ------------------------------------------------------------------ */
const Magnetic = ({ children, className = "", ...props }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15 });
  const sy = useSpring(y, { stiffness: 200, damping: 15 });

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.4);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.4);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      className={className}
      {...props}
    >
      {children}
    </motion.a>
  );
};

/* ------------------------------------------------------------------ */
/*  Spotlight card — tracks cursor to light its surface              */
/* ------------------------------------------------------------------ */
const SpotlightCard = ({ children, className = "", ...props }) => {
  const onMove = useCallback((e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  }, []);
  return (
    <div onMouseMove={onMove} className={`spotlight glow-border ${className}`} {...props}>
      {children}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  Navbar                                                            */
/* ------------------------------------------------------------------ */
/* ------------------------------------------------------------------ */
/*  Logo — ouroboros "Ö" ring with umlaut + symmetric double-K (ÖKK)   */
/* ------------------------------------------------------------------ */
const Logo = ({ className = "" }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" role="img" aria-label="Özgür Kaan Kaya">
    <defs>
      <linearGradient id="okk-grad" x1="8" y1="6" x2="92" y2="94" gradientUnits="userSpaceOnUse">
        <stop stopColor="#a78bfa" />
        <stop offset="0.5" stopColor="#e879f9" />
        <stop offset="1" stopColor="#fbbf24" />
      </linearGradient>
    </defs>

    {/* umlaut (Ö) — sits above the ring, spread to the sides, not touching */}
    <circle cx="32" cy="5.5" r="4.2" fill="#fbbf24" />
    <circle cx="68" cy="5.5" r="4.2" fill="#fbbf24" />

    {/* ouroboros body — snake curved into the "O" */}
    <path d="M86.14 38.26 A38 38 0 1 0 86.14 61.74" stroke="url(#okk-grad)" strokeWidth="8" strokeLinecap="round" />
    {/* head biting the tail */}
    <path d="M77 39 Q92 33 90.5 46 Q89 59 79 57 Q73 49 77 39 Z" fill="url(#okk-grad)" />
    {/* eye */}
    <circle cx="84.5" cy="43" r="1.7" fill="#0b0b16" />

    {/* symmetric double-K monogram inside the ring */}
    <g stroke="url(#okk-grad)" strokeLinecap="round" strokeLinejoin="round">
      <path d="M50 16 V84" strokeWidth="6" />
      <path d="M50 50 L74 26 M50 50 L26 26 M50 50 L26 74 M50 50 L74 74" strokeWidth="5.5" />
    </g>
  </svg>
);

/* ------------------------------------------------------------------ */
/*  Intro — logo draws itself, then flies into the navbar             */
/* ------------------------------------------------------------------ */
const EASE_DRAW = [0.65, 0, 0.35, 1];
const draw = (delay, duration) => ({
  initial: { pathLength: 0, opacity: 0 },
  animate: { pathLength: 1, opacity: 1 },
  transition: { pathLength: { delay, duration, ease: EASE_DRAW }, opacity: { delay, duration: 0.01 } },
});

const IntroLogo = ({ className = "" }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" role="img" aria-label="Özgür Kaan Kaya">
    <defs>
      <linearGradient id="okk-grad-intro" x1="8" y1="6" x2="92" y2="94" gradientUnits="userSpaceOnUse">
        <stop stopColor="#a78bfa" />
        <stop offset="0.5" stopColor="#e879f9" />
        <stop offset="1" stopColor="#fbbf24" />
      </linearGradient>
    </defs>

    {/* ouroboros ring draws around */}
    <motion.path
      d="M86.14 38.26 A38 38 0 1 0 86.14 61.74"
      stroke="url(#okk-grad-intro)"
      strokeWidth="8"
      strokeLinecap="round"
      {...draw(0.1, 0.9)}
    />

    {/* double-K grows out from the centre */}
    <g stroke="url(#okk-grad-intro)" strokeLinecap="round" strokeLinejoin="round">
      <motion.path d="M50 50 V16" strokeWidth="6" {...draw(0.45, 0.45)} />
      <motion.path d="M50 50 V84" strokeWidth="6" {...draw(0.45, 0.45)} />
      {["M50 50 L74 26", "M50 50 L26 26", "M50 50 L26 74", "M50 50 L74 74"].map((d) => (
        <motion.path key={d} d={d} strokeWidth="5.5" {...draw(0.62, 0.42)} />
      ))}
    </g>

    {/* head bites the tail */}
    <motion.path
      d="M77 39 Q92 33 90.5 46 Q89 59 79 57 Q73 49 77 39 Z"
      fill="url(#okk-grad-intro)"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.95, type: "spring", stiffness: 420, damping: 14 }}
    />
    <motion.circle
      cx="84.5"
      cy="43"
      r="1.7"
      fill="#0b0b16"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.15 }}
    />

    {/* umlaut dots drop in */}
    {[32, 68].map((cx, i) => (
      <motion.circle
        key={cx}
        cx={cx}
        cy="5.5"
        r="4.2"
        fill="#fbbf24"
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.15 + i * 0.1, type: "spring", stiffness: 520, damping: 13 }}
      />
    ))}
  </svg>
);

const Intro = ({ leaving, onLeave, onDone }) => {
  const logoRef = useRef(null);
  const [fly, setFly] = useState(null);

  // draw → hold → leave (click / any key skips ahead)
  useEffect(() => {
    const t = setTimeout(onLeave, 2400);
    window.addEventListener("keydown", onLeave);
    document.body.style.overflow = "hidden";
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onLeave);
      document.body.style.overflow = "";
    };
  }, [onLeave]);

  // measure the navbar slot and fly the logo into it
  useEffect(() => {
    if (!leaving) return;
    const target = document.querySelector("[data-nav-logo]");
    const el = logoRef.current;
    if (!target || !el) {
      onDone();
      return;
    }
    const t = target.getBoundingClientRect();
    const l = el.getBoundingClientRect();
    setFly({
      x: t.left + t.width / 2 - (l.left + l.width / 2),
      y: t.top + t.height / 2 - (l.top + l.height / 2),
      scale: t.width / l.width,
    });
  }, [leaving, onDone]);

  const fade = { duration: 0.25 };

  return (
    <div
      onClick={onLeave}
      className={`fixed inset-0 z-[100] grid place-items-center ${leaving ? "pointer-events-none" : "cursor-pointer"}`}
    >
      <motion.div
        aria-hidden
        animate={{ opacity: leaving ? 0 : 1 }}
        transition={{ duration: 0.8, ease: EASE_DRAW }}
        className="absolute inset-0 bg-ink-950"
      />
      <motion.div
        aria-hidden
        initial={{ scale: 0.4, opacity: 0 }}
        animate={leaving ? { opacity: 0 } : { scale: [0.4, 1.15, 1], opacity: [0, 0.9, 0.6] }}
        transition={leaving ? fade : { duration: 1.6, ease: "easeOut" }}
        className="pointer-events-none absolute h-80 w-80 rounded-full bg-violet-600/30 blur-[100px]"
      />
      <div className="relative flex flex-col items-center">
        <motion.div
          ref={logoRef}
          animate={fly || { x: 0, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          onAnimationComplete={() => fly && onDone()}
          className="h-32 w-32 sm:h-40 sm:w-40"
        >
          <IntroLogo className="h-full w-full drop-shadow-[0_4px_24px_rgba(139,92,246,0.45)]" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 10, letterSpacing: "0.6em" }}
          animate={leaving ? { opacity: 0, y: -6 } : { opacity: 1, y: 0, letterSpacing: "0.28em" }}
          transition={leaving ? fade : { delay: 1.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 font-display text-sm font-semibold uppercase text-slate-200"
        >
          Özgür Kaan Kaya
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: leaving ? 0 : 1 }}
          transition={leaving ? fade : { delay: 1.6, duration: 0.6 }}
          className="mt-2 font-mono text-[11px] text-slate-500"
        >
          Genel Müdür · Metro Travel
        </motion.div>
      </div>
    </div>
  );
};

const shouldPlayIntro = () => {
  try {
    if (new URLSearchParams(window.location.search).has("intro")) return true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    return !sessionStorage.getItem("okk-intro");
  } catch (e) {
    return true;
  }
};

const links = [
  { id: "home", label: "Ana Sayfa" },
  { id: "about", label: "Hakkımda" },
  { id: "experience", label: "Deneyim" },
  { id: "projects", label: "Projeler" },
];

const Navbar = ({ introDone }) => {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) setActive(en.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <motion.div
        style={{ scaleX: bar }}
        className="fixed left-0 top-0 z-[60] h-[2px] w-full origin-left bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-spark"
      />
      <nav
        className={`fixed top-0 z-50 w-full transition-all duration-300 ${
          scrolled ? "border-b border-white/10 bg-ink-950/70 backdrop-blur-xl" : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#home" data-nav-logo className="group flex h-10 w-10 items-center" aria-label="Özgür Kaan Kaya">
            <Logo
              className={`h-10 w-10 drop-shadow-[0_2px_10px_rgba(139,92,246,0.35)] transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-6 ${
                introDone ? "" : "invisible"
              }`}
            />
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition ${
                  active === l.id ? "text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                {active === l.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-white/10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{l.label}</span>
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="hidden rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white transition hover:border-spark/60 hover:text-spark md:inline-block"
          >
            Konuşalım
          </a>

          <button
            onClick={() => setOpen((o) => !o)}
            className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 text-white md:hidden"
            aria-label="Menü"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-white/10 bg-ink-950/95 backdrop-blur-xl md:hidden"
            >
              <div className="flex flex-col px-5 py-3">
                {links.map((l) => (
                  <a
                    key={l.id}
                    href={`#${l.id}`}
                    onClick={() => setOpen(false)}
                    className={`py-3 text-base ${active === l.id ? "text-spark" : "text-slate-300"}`}
                  >
                    {l.label}
                  </a>
                ))}
                <a href="#contact" onClick={() => setOpen(false)} className="py-3 text-base font-semibold text-spark">
                  Konuşalım
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

/* ------------------------------------------------------------------ */
/*  Hero                                                              */
/* ------------------------------------------------------------------ */
const heroWords = ["seyahat teknolojisi", "ürün & platform", "iç sistemler", "veri & otomasyon"];

const Hero = ({ ready }) => {
  const [wi, setWi] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setWi((i) => (i + 1) % heroWords.length), 2200);
    return () => clearInterval(t);
  }, []);

  const title = "Özgür Kaan Kaya";

  return (
    <section id="home" className="relative flex min-h-screen items-center px-5 pt-28 pb-16">
      <div className="mx-auto w-full max-w-5xl">
        {ready && (<>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-slate-300"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Genel Müdür · Metro Travel
        </motion.div>

        <h1 className="font-display text-5xl font-bold leading-[1.08] tracking-tight text-white sm:text-7xl md:text-8xl">
          <span className="block pb-2">
            {title.split(" ").map((word, wIdx) => (
              <span key={wIdx} className="mr-4 inline-block">
                {word.split("").map((ch, i) => (
                  <motion.span
                    key={i}
                    initial={{ y: 24, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      delay: 0.15 + wIdx * 0.1 + i * 0.03,
                      duration: 0.7,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block"
                  >
                    {ch}
                  </motion.span>
                ))}
              </span>
            ))}
          </span>
        </h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-display text-2xl font-medium text-slate-400 sm:text-3xl"
        >
          <span>Odak:</span>
          <span className="relative inline-grid h-[1.4em] overflow-hidden align-bottom">
            <AnimatePresence mode="wait">
              <motion.span
                key={wi}
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: "-100%", opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="text-gradient whitespace-nowrap font-semibold"
              >
                {heroWords[wi]}
              </motion.span>
            </AnimatePresence>
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-8 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg"
        >
          Metro Travel'ın Genel Müdürü olarak otobüs, otel ve uçak satışını tek çatıda toplayan
          seyahat platformumuzu stratejisinden koduna kadar uçtan uca yönetiyorum. İş kararlarını ve
          teknik mimariyi aynı masada kurmayı, süreçleri yazılımla hızlandırmayı seviyorum.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Magnetic
            href="#contact"
            className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-spark px-7 py-3.5 font-display text-sm font-bold text-ink-950 shadow-lg shadow-amber-500/20 transition-shadow hover:shadow-amber-500/40"
          >
            İletişime Geç
            <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Magnetic>
          <Magnetic
            href="#projects"
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 font-display text-sm font-semibold text-white transition hover:border-violet-400/60 hover:bg-white/5"
          >
            Projelerimi Gör
          </Magnetic>
        </motion.div>

        {/* stat strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-16 grid max-w-lg grid-cols-3 gap-6"
        >
          {[
            { k: "20+", v: "Tamamlanan proje" },
            { k: "3", v: "Satış dikeyi tek platformda" },
            { k: "2", v: "Ülkede iş deneyimi" },
          ].map((s) => (
            <div key={s.v}>
              <div className="font-display text-3xl font-bold text-white">{s.k}</div>
              <div className="mt-1 text-xs text-slate-500">{s.v}</div>
            </div>
          ))}
        </motion.div>
        </>)}
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/*  Tech marquee                                                      */
/* ------------------------------------------------------------------ */
const stack = [
  "TypeScript", "Next.js", "React", "NestJS", "Python", "PostgreSQL", "Prisma", "Redis · BullMQ",
  "Docker", "Tailwind CSS", "Claude API", "Playwright", "Veri Analizi", "Otomasyon", "Ürün Yönetimi",
];

const Marquee = () => (
  <div className="marquee-mask relative overflow-hidden border-y border-white/5 bg-white/[0.015] py-5">
    <div className="flex w-max animate-marquee gap-4">
      {[...stack, ...stack].map((s, i) => (
        <span
          key={i}
          className="flex items-center gap-2 whitespace-nowrap rounded-full border border-white/10 px-4 py-1.5 font-mono text-xs text-slate-400"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-violet-400/70" />
          {s}
        </span>
      ))}
    </div>
  </div>
);

/* ------------------------------------------------------------------ */
/*  Section heading                                                  */
/* ------------------------------------------------------------------ */
const Heading = ({ index, title, kicker }) => (
  <Reveal className="mb-12">
    <div className="mb-3 flex items-center gap-3 font-mono text-xs text-violet-400">
      <span>{index}</span>
      <span className="h-px w-8 bg-violet-400/40" />
      <span className="uppercase tracking-widest text-slate-500">{kicker}</span>
    </div>
    <h2 className="font-display text-4xl font-bold text-white sm:text-5xl">{title}</h2>
  </Reveal>
);

/* ------------------------------------------------------------------ */
/*  About                                                             */
/* ------------------------------------------------------------------ */
const skillGroups = [
  {
    icon: Briefcase,
    color: "text-spark",
    dot: "bg-spark",
    title: "Yönetim",
    items: ["Şirket yönetimi", "Ürün & platform stratejisi", "Tedarikçi & iş ortaklıkları", "Süreç optimizasyonu"],
  },
  {
    icon: Code,
    color: "text-violet-400",
    dot: "bg-violet-400",
    title: "Geliştirme",
    items: ["TypeScript · Next.js · React", "NestJS · Node.js", "Python", "PostgreSQL · Redis", "Docker · Linux"],
  },
  {
    icon: TrendingUp,
    color: "text-fuchsia-400",
    dot: "bg-fuchsia-400",
    title: "Veri & AI",
    items: ["Veri analizi & raporlama", "Otomasyon", "LLM entegrasyonları", "Dashboard & projeksiyon"],
  },
];

const About = () => (
  <section id="about" className="relative px-5 py-28">
    <div className="mx-auto max-w-6xl">
      <Heading index="01" kicker="Kimim" title="Hakkımda" />

      <div className="grid gap-10 md:grid-cols-5">
        <div className="md:col-span-3">
          <Reveal>
            <p className="text-lg leading-relaxed text-slate-300">
              Yazılım geliştirme ile yöneticiliği aynı kişide birleştiren bir profesyonelim. Bugün
              Metro Travel'ın Genel Müdürüyüm: şirketin stratejisini yönetirken platformumuzun
              mimarisini ve kodunu da bizzat kuruyorum.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 leading-relaxed text-slate-400">
              Polonya'da freelance web geliştirici ve hesap yöneticisi olarak başlayan kariyerim,
              Metro Holding bünyesinde iş analistliğinden yönetim kuruluna, oradan yazılım geliştirme
              uzmanlığına uzandı. Bu süreçte şubelerin sipariş ve tedarik sistemlerinden canlı
              analitik panellere kadar grubun iç sistemlerini geliştirdim; bu birikimle Metro
              Travel'ın genel müdürlüğünü üstlendim.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {skillGroups.map((g, i) => {
              const Icon = g.icon;
              return (
                <Reveal key={g.title} delay={0.15 + i * 0.05}>
                  <SpotlightCard className="h-full rounded-2xl glass p-5">
                    <Icon className={`mb-3 ${g.color}`} size={22} />
                    <h3 className="mb-3 font-display font-bold text-white">{g.title}</h3>
                    <ul className="space-y-1.5 text-sm text-slate-400">
                      {g.items.map((x) => (
                        <li key={x} className="flex gap-2">
                          <span className={`mt-1.5 h-1 w-1 shrink-0 rounded-full ${g.dot}`} />
                          {x}
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Education */}
        <div className="md:col-span-2">
          <Reveal delay={0.15}>
            <SpotlightCard className="rounded-2xl glass p-7">
              <div className="mb-6 flex items-center gap-2">
                <Sparkles size={18} className="text-spark" />
                <h3 className="font-display text-lg font-bold text-white">Eğitim</h3>
              </div>
              <ul className="space-y-6">
                <li className="relative border-l border-white/10 pl-5">
                  <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-violet-500" />
                  <div className="font-mono text-xs text-violet-400">2022 - 2024</div>
                  <div className="mt-1 font-medium text-white">Bilgisayar Bilimleri Lisans</div>
                  <div className="text-sm text-slate-500">Wroclaw University of Horyzont</div>
                </li>
                <li className="relative border-l border-white/10 pl-5">
                  <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-fuchsia-500" />
                  <div className="font-mono text-xs text-violet-400">2018 - 2022</div>
                  <div className="mt-1 font-medium text-white">Bilgisayar Bilimleri Lisans</div>
                  <div className="text-sm text-slate-500">Wroclaw University of Science & Technology</div>
                </li>
              </ul>
              <div className="mt-6 border-t border-white/10 pt-5">
                <h4 className="mb-2 font-display text-sm font-bold text-white">Diller</h4>
                <div className="flex flex-wrap gap-2 text-xs text-slate-400">
                  <span className="rounded-full border border-white/10 px-3 py-1">Türkçe · Ana Dil</span>
                  <span className="rounded-full border border-white/10 px-3 py-1">İngilizce · Profesyonel</span>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/*  Experience                                                        */
/* ------------------------------------------------------------------ */
const experiences = [
  {
    role: "Genel Müdür",
    company: "Metro Travel",
    date: "Ağustos 2026 – Halen",
    location: "İstanbul, Türkiye",
    icon: Briefcase,
    current: true,
    description: [
      "Metro Turizm güvencesiyle otobüs, otel ve uçak satışını tek çatıda toplayan seyahat platformunun stratejisini ve kuruluşunu yönetiyorum.",
      "Platformun mimarisini ve geliştirmesini bizzat üstleniyorum: TypeScript monorepo, Next.js, NestJS ve PostgreSQL üzerinde tedarikçi entegrasyonları, rezervasyon ve ödeme altyapısı.",
      "Tedarikçi ve iş ortaklığı anlaşmalarını, mevzuat uyumunu, finans/mutabakat süreçlerini ve yayına alma planını yürütüyorum.",
    ],
  },
  {
    role: "Yazılım Geliştirme Uzmanı",
    company: "Metro Holding",
    date: "Şubat 2026 – Ağustos 2026",
    location: "Türkiye",
    icon: Cpu,
    description: [
      "Python kullanarak işletmelerimizin operasyonlarını yöneten yönetici (admin) arayüzleri geliştirdim.",
      "React ve frontend kütüphaneleriyle şirketimizin kurumsal web sitelerini geliştirdim.",
      "Şubelerin sipariş süreçlerini, tam entegre çalışan full-stack bir uygulama olarak baştan sona geliştirdim.",
    ],
  },
  {
    role: "Yönetim Kurulu Başkan Yardımcısı",
    company: "Ekspres Kafe (Metro Holding)",
    date: "Kasım 2025 – Ocak 2026",
    location: "Türkiye",
    icon: Coffee,
    description: [
      "Coffee Express ve KöftExpress markalarımızın operasyonel ve stratejik yönetiminde aktif rol aldım.",
      "Türk kahvesi ve menemen markalarımızın patent sürecini yönetip tescilini aldım.",
      "Tedarikçi ilişkilerini yöneterek aynı kaliteyi daha uygun maliyetle sağlayan satın alma stratejileri geliştirdim.",
    ],
  },
  {
    role: "İş Analisti",
    company: "Metro Holding",
    date: "Ağustos 2025 – Ekim 2025",
    location: "Türkiye",
    icon: Database,
    description: [
      "Satış verilerini işleyen otomasyon yazılımları geliştirerek ciro, ürün ve operasyon performansı raporları oluşturdum.",
      "İş süreçlerini analiz edip iyileştirme fırsatlarını belirledim ve yönetime düzenli analitik içgörüler sundum.",
    ],
  },
  {
    role: "Hesap Yöneticisi",
    company: "Jouret Development Solutions",
    date: "Şubat 2024 – Kasım 2024",
    location: "Polonya",
    icon: TrendingUp,
    description: [
      "Müşteri hedeflerine uygun, mobil uyumlu landing page'ler tasarlayıp geliştirerek dönüşüm oranlarını artırdım.",
      "Müşteri araştırması, proje görüşmeleri ve satış süreçlerini uçtan uca yönettim (HubSpot, SalesQL vb.).",
    ],
  },
  {
    role: "Freelance Web Geliştirici",
    company: "Freelancer",
    date: "Mayıs 2023 – Ocak 2024",
    location: "Polonya",
    icon: Code,
    description: [
      "React.js ve Tailwind CSS ile modern, mobil uyumlu web siteleri geliştirdim.",
      "Güncel teknolojileri takip ederek performans ve erişilebilirliğe odaklı, başarılı bir UX/UI deneyimi tasarladım.",
    ],
  },
];

const Experience = () => (
  <section id="experience" className="relative px-5 py-28">
    <div className="mx-auto max-w-4xl">
      <Heading index="02" kicker="Yolculuk" title="İş Deneyimi" />
      <div className="relative">
        <div className="absolute left-[15px] top-2 h-full w-px bg-gradient-to-b from-violet-500/60 via-white/10 to-transparent md:left-1/2" />
        <div className="space-y-8">
          {experiences.map((exp, index) => {
            const Icon = exp.icon;
            return (
              <Reveal key={index} delay={index * 0.05}>
                <div className="relative pl-12 md:pl-0">
                  <span className="absolute left-[7px] top-6 z-10 grid h-4 w-4 place-items-center rounded-full border border-violet-400 bg-ink-950 md:left-1/2 md:-translate-x-1/2">
                    <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                  </span>
                  <div
                    className={`md:w-1/2 ${
                      index % 2 === 0 ? "md:pr-10" : "md:ml-auto md:pl-10"
                    }`}
                  >
                    <SpotlightCard className="rounded-2xl glass p-6 transition duration-300 hover:-translate-y-1">
                      <div className="mb-4 flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 text-violet-300">
                            <Icon size={18} />
                          </div>
                          <div>
                            <h3 className="font-display font-bold leading-tight text-white">{exp.role}</h3>
                            <span className="text-sm text-violet-300">{exp.company}</span>
                          </div>
                        </div>
                        {exp.current && (
                          <span className="flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
                            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                            Halen
                          </span>
                        )}
                      </div>
                      <div className="mb-4 flex items-center gap-3 font-mono text-xs text-slate-500">
                        <span>{exp.date}</span>
                        <span className="flex items-center gap-1">
                          <MapPin size={11} /> {exp.location}
                        </span>
                      </div>
                      <ul className="space-y-2 text-sm text-slate-400">
                        {exp.description.map((item, i) => (
                          <li key={i} className="flex gap-2">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-violet-400/70" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </SpotlightCard>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/*  Projects data                                                     */
/* ------------------------------------------------------------------ */
const flagship = {
  title: "Metro Travel",
  subtitle: "Otobüs · Otel · Uçak — tek çatı altında seyahat platformu",
  domain: "Metro Travel",
  images: ["/images/metro1.webp", "/images/metro2.webp", "/images/metro3.webp", "/images/metro4.webp"],
  kind: "flagship",
  tags: ["TypeScript", "Next.js 15", "NestJS", "PostgreSQL", "Redis", "Claude API"],
  description:
    "Metro Turizm güvencesiyle otobüs bileti, otel ve uçak satışını tek platformda birleştiren çok tedarikçili online seyahat acentesi (OTA). Genel Müdür olarak ürün vizyonundan mimariye, tedarikçi entegrasyonlarından ödeme altyapısına kadar platformu baştan sona kurdum.",
  fullDescription:
    "Metro Travel, Metro Turizm markasının güveniyle otobüs bileti, otel rezervasyonu ve uçak biletini tek çatı altında sunan çok tedarikçili bir seyahat platformu. Şirketin Genel Müdürü olarak hem iş modelini, tedarikçi anlaşmalarını ve yayına alma planını yönetiyor; hem de platformun mimarisini ve kodunu bizzat geliştiriyorum. Sistem, her tedarikçinin farklı API'sini ortak bir veri modeline çeviren adaptör katmanı, paralel arama, fiyatlandırma ve sıralama servisleri, saga tabanlı rezervasyon akışı ve çift kayıtlı muhasebe defteri üzerine kurulu.",
  metrics: [
    { k: "3", v: "Satış dikeyi" },
    { k: "4", v: "Dil · TR EN BG KA" },
    { k: "130+", v: "Veri modeli" },
    { k: "1.300+", v: "Commit" },
  ],
  highlights: [
    "Tedarikçiden bağımsız mimari: her tedarikçi API'si (SOAP/XML/REST) bir adaptörle ortak kanonik modele çevriliyor; arama paralel fan-out → tekilleştirme → sıralama → fiyatlandırma hattından geçiyor.",
    "Güvenli satış zinciri: fiyat onayı gelmeden ödeme açılmıyor, rezervasyon idempotent; her satış değişmez bir anlık görüntü ve çift kayıtlı muhasebe defterine (ledger) yazılıyor.",
    "Ödeme ve finans: 3D Secure sanal POS, iade/iptal durum makinesi, mutabakat, kur ve fiyatlandırma (markup) kuralları.",
    "MetroPilot: Claude API ile çalışan, bütçeden başlayıp rota ve konaklama öneren yapay zekâ seyahat asistanı. Otel açıklamalarını yazan ve fotoğrafları seçip puanlayan AI hatları.",
    "Müşteri deneyimi: koltuk seçimi ve güzergâh görünümü, harita üzerinde otel arama, Fırsat Radarı, Metro Para sadakat cüzdanı, 4 dil ve çoklu para birimi.",
    "Yönetim: admin paneli (rezervasyon, finans, kampanya, sıralama, analitik, içerik) ve tedarikçi paneli.",
    "Altyapı ve kalite: Docker, Caddy, sertleştirilmiş Ubuntu sunucular, yayın/yedek/sağlık betikleri; Playwright ile uçtan uca ve görsel QA turları, Web Vitals ölçümü.",
  ],
  stackGroups: [
    { icon: Layers, title: "Frontend", items: ["Next.js 15 (App Router)", "React", "TypeScript", "Tailwind CSS", "shadcn/ui · Radix", "Framer Motion", "next-intl", "MapLibre GL"] },
    { icon: Server, title: "Backend", items: ["NestJS", "Node.js", "NextAuth", "Zod", "Argon2"] },
    { icon: Database, title: "Veri & Kuyruk", items: ["PostgreSQL 16", "Prisma", "Redis 7", "BullMQ"] },
    { icon: Bot, title: "Yapay Zekâ", items: ["Claude API (Anthropic SDK)", "Claude Vision", "sharp"] },
    { icon: Rocket, title: "Altyapı & Kalite", items: ["Turborepo · pnpm", "Docker", "Caddy", "Ubuntu", "Playwright", "Vitest", "Microsoft Clarity"] },
  ],
};

const featured = [
  {
    title: "Şube Sipariş & Tedarik Otomasyonu",
    domain: "siparis.coffeeexpress.com.tr",
    images: ["/images/siparis1.png", "/images/siparis2.png", "/images/siparis3.png"],
    emoji: "📦",
    accent: "from-violet-500/30 to-fuchsia-500/15",
    kind: "internal",
    tags: ["React", "Python", "Full-stack", "E-Fatura", "Otomasyon"],
    description:
      "Şubelerin siparişlerini tek sistemden verip tedarik, irsaliye ve e-fatura süreçlerini uçtan uca otomatikleştiren full-stack uygulama.",
    fullDescription:
      "Zincir şubelerimizin sipariş süreçlerini baştan sona dijitalleştiren, tam entegre full-stack bir uygulama olarak geliştirdim. Şubeler siparişlerini tek panelden veriyor; sistem tedarik, irsaliye ve e-fatura adımlarını otomatik olarak yürütüyor. Böylece manuel evrak ve takip yükü ortadan kalkıyor, tedarik zinciri gerçek zamanlı ve hatasız işliyor. En son geliştirdiğim ve şu anda aktif kullanılan sistem.",
  },
  {
    title: "Canlı Operasyon & Analitik Panel",
    domain: "ops.coffeeexpress.com.tr",
    images: ["/images/ops2.png", "/images/ops1.png", "/images/ops3.png"],
    emoji: "📊",
    accent: "from-indigo-500/30 to-violet-500/15",
    kind: "internal",
    tags: ["Python", "Veri Analizi", "Dashboard", "Projeksiyon"],
    description:
      "Tüm işletmelerin satış-alış verilerini anlık olarak tek panelde toplayıp modelle projeksiyon üreten analitik arayüz.",
    fullDescription:
      "İşletmelerimizin satış, alış ve ürün bazlı tüm detaylarını anlık olarak tek panelde bir araya getiren analitik bir arayüz geliştirdim. Yönetim, hangi üründen ne kadar satıldığını/alındığını canlı olarak görebiliyor; sistem bu veriler üzerinde model çalıştırarak ileriye dönük projeksiyonlar üretiyor. Karar alma süreçlerini veriye dayalı ve hızlı hale getiren merkezî bir operasyon merkezi.",
  },
  {
    title: "Çukurova Psikodrama — Kurumsal Web",
    domain: "cukurovapsikodrama.com.tr",
    url: "https://cukurovapsikodrama.com.tr",
    images: ["/images/cukurova1.webp", "/images/cukurova2.webp", "/images/cukurova3.webp"],
    emoji: "🎭",
    accent: "from-violet-500/30 to-amber-400/15",
    kind: "live",
    tags: ["HTML/CSS/JS", "Google Apps Script", "Google Sheets", "Marka Uyarlama"],
    description:
      "Adana'daki psikolojik danışma merkezi için grup kaydı, başvuru ve blog altyapısı olan kurumsal web sitesi.",
    fullDescription:
      "Özel Çukurova Psikodrama ve Grup Çalışmaları Rehberlik ve Psikolojik Danışma Merkezi için kurumsal web sitesini tasarlayıp geliştirdim. Müşteriye iki farklı tasarım yönü sunup seçilen tasarım üzerinden geri bildirim turlarıyla ilerledim; kurum kimliğini (logo, ikon seti, renk sistemi) PDF kimlik çalışmasından çıkaran bir Python varlık hattı kurdum. Arka uçta sunucu maliyeti olmadan Google Apps Script kullandım: grup çalışmaları Google E-Tablo'dan yönetiliyor, kayıt ve başvuru formları tabloya düşüp ekibe e-posta bildirimi gönderiyor, blog yazıları doğrudan Google Dokümanlar'dan yayınlanıyor. Böylece merkez ekibi teknik bilgiye ihtiyaç duymadan içeriği kendisi güncelleyebiliyor.",
  },
  {
    title: "Başak Tarım Market — İşletme Sitesi",
    domain: "basaktarimmarket.com.tr",
    url: "https://basaktarimmarket.com.tr",
    images: ["/images/basak1.webp", "/images/basak2.webp", "/images/basak3.webp"],
    emoji: "🌾",
    accent: "from-lime-500/30 to-emerald-500/15",
    kind: "live",
    tags: ["HTML/CSS/JS", "Yerel SEO", "Schema.org", "Responsive"],
    description:
      "Edremit'teki tarım ve bahçe marketi için yerel aramaya odaklı, hızlı ve mobil uyumlu tanıtım sitesi.",
    fullDescription:
      "Edremit'te tohum, gübre, zirai ilaç ve bahçe makineleri satan Başak Tarım Market için tek sayfalık, hızlı yüklenen bir tanıtım sitesi tasarlayıp geliştirdim. Ürün grupları, mağaza galerisi, Google yorumları ve tek dokunuşla arama / yol tarifi butonlarıyla ziyaretçiyi doğrudan mağazaya yönlendirecek şekilde kurguladım. Yerel aramada görünürlük için LocalBusiness yapısal verisi (adres, konum, çalışma saatleri, puan) ve Open Graph etiketleri kullandım; framework kullanmadan saf HTML/CSS/JS ile hafif tuttum.",
  },
  {
    title: "Coffee Express — Kurumsal Web",
    domain: "coffeeexpress.com.tr",
    url: "https://coffeeexpress.com.tr",
    images: ["/images/coffee1.png", "/images/coffee2.png"],
    emoji: "☕",
    accent: "from-amber-500/30 to-orange-500/15",
    kind: "live",
    tags: ["React", "Tailwind CSS", "Kurumsal", "Web Tasarım"],
    description:
      "Coffee Express markası için sıfırdan tasarlayıp geliştirdiğim kurumsal web sitesi.",
    fullDescription:
      "Coffee Express markamız için kurumsal web sitesini sıfırdan tasarlayıp geliştirdim. Marka kimliğini yansıtan modern, hızlı ve mobil uyumlu bir arayüz kurdum; içerik yapısı ve kullanıcı deneyimi marka tanıtımına odaklı olacak şekilde kurgulandı.",
  },
  {
    title: "KöftExpress — Kurumsal Web",
    domain: "koftexpress.com.tr",
    url: "https://koftexpress.com.tr",
    images: ["/images/kofte1.png", "/images/kofte2.png"],
    emoji: "🍢",
    accent: "from-rose-500/30 to-fuchsia-500/15",
    kind: "live",
    tags: ["React", "Tailwind CSS", "Kurumsal", "Web Tasarım"],
    description:
      "KöftExpress markası için tasarlayıp geliştirdiğim kurumsal web sitesi.",
    fullDescription:
      "KöftExpress markamız için kurumsal web sitesini tasarlayıp geliştirdim. Coffee Express ile tutarlı bir tasarım dili kurarak, markanın dijital vitrinini modern ve responsive bir yapıda hayata geçirdim.",
  },
];

const others = [
  {
    title: "World Bank Nüfus Dashboard (1960–2024)",
    tags: ["Python", "Streamlit", "Pandas", "Plotly"],
    thumbnail: "/images/verianalizi1.png",
    description: "World Bank nüfus verisiyle ülke analizi, karşılaştırma ve harita dashboard'u.",
    fullDescription:
      "World Bank'in 1960–2024 toplam nüfus verisini kullanarak interaktif bir dashboard geliştirdim. Uygulama; ülke bazlı trend analizi, yıllık büyüme oranları ve anomali paneli, çoklu ülke karşılaştırma, filtrelenebilir keşfet sayfası (CSV indirme) ve dünya haritası (nüfus / yüzde değişim / mutlak değişim) özelliklerini içerir. Projeyi analiz yeteneklerimi geliştirmek amacıyla geliştirdim.",
    github: "https://github.com/odoublek/total-population-dashboard",
    images: ["/images/verianalizi1.png", "/images/verianalizi2.png", "/images/verianalizi3.png"],
  },
  {
    title: "Satış Raporlama & Otomasyon Sistemi",
    tags: ["Python", "Excel", "Otomasyon", "Raporlama"],
    thumbnail: "/images/toplamcirolar.png",
    description: "Excel verilerini işleyip günlük/haftalık/aylık raporlar üreten Python otomasyonu.",
    fullDescription:
      "Excel'den günlük, saatlik, haftalık veya aylık düzeyde veri çekip işleyen bir Python otomasyon sistemi tasarladım. Sistem; veri temizleme, zaman serisi özetleri, grafik üretimi ve KPI hesaplamalarını otomatikleştirir. Çıktılar PDF/Word raporları ve Excel özet dosyaları olarak otomatik üretilir: ürünün haftalık/aylık satış grafiği, şubelere göre saatlik satış ısı haritası ve toplam sipariş & ciro trend çizgileri.",
    images: ["/images/aylıksatislar.png", "/images/pidetoplamsatislar.png", "/images/saatdilimisatislar.png"],
  },
  {
    title: "Medikal Klinik Websitesi",
    tags: ["Tailwind CSS", "JavaScript", "Sağlık Turizmi"],
    thumbnail: "/images/websitesi1.png",
    description: "Uluslararası hastalar için modern, çok dilli klinik web sitesi.",
    fullDescription:
      "İstanbul merkezli bir medikal turizm kliniği için tasarladığım web sitesi; klinik hizmetleri, doktor profilleri, hasta yorumları ve iletişim bölümlerini içerir. Responsive tasarım ve Tailwind CSS ile modern bir arayüz kurdum; çok dilli yapı ve hızlı erişim odaklı sayfa düzenleriyle uluslararası hastalar için etkili bir tanıtım platformu sağladım.",
    github: "https://github.com/odoublek/turan-atilla-clinic",
    images: ["/images/websitesi2.png", "/images/websitesi3.png", "/images/websitesi4.png"],
  },
  {
    title: "Kömür Tüketimi – Sıcaklık Analizi",
    tags: ["Python", "Pandas", "Matplotlib"],
    thumbnail: "/images/coal_usage_trend.png",
    description: "İngiltere kömür tüketimi ve sıcaklık değişimi arasındaki ilişki analizi.",
    fullDescription:
      "İngiltere'de yıllara göre kömür tüketiminin nasıl değiştiğini ve sıcaklık dalgalanmalarıyla ilişkisini inceledim. Veriler temizlendi, yıllık ortalamalar çıkarıldı ve regresyon modeliyle tahminler üretildi. Grafikler, hem sıcaklığın hem de tüketimin uzun yıllardaki eğilimlerini açık biçimde ortaya koyuyor.",
    github: "https://github.com/odoublek/SystemAnalysisProject",
    images: ["/images/prediction_plot.png", "/images/coal_usage_trend.png", "/images/temperature_trend.png"],
  },
];

/* --- Flagship (main project) card --- */
const FlagshipCard = ({ project, onClick }) => {
  const [slide, setSlide] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % project.images.length), 4200);
    return () => clearInterval(t);
  }, [project.images.length]);

  return (
    <Reveal>
      <SpotlightCard className="overflow-hidden rounded-3xl glass">
        <div className="grid lg:grid-cols-5">
          {/* screenshot carousel */}
          <button
            onClick={onClick}
            className="group relative block overflow-hidden bg-gradient-to-br from-orange-500/25 via-indigo-500/15 to-transparent text-left lg:col-span-3"
            aria-label="Metro Travel detaylarını aç"
          >
            <div className="flex items-center gap-2 border-b border-white/10 bg-ink-950/40 px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="ml-2 flex-1 truncate rounded-md bg-ink-950/50 px-3 py-1 font-mono text-[11px] text-slate-400">
                Bağlantı yakında paylaşılacak
              </span>
            </div>
            <div className="relative aspect-[16/10] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={slide}
                  src={project.images[slide]}
                  alt={project.title}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
              </AnimatePresence>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-900/60 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
                {project.images.map((_, i) => (
                  <span
                    key={i}
                    className={`h-1.5 rounded-full transition-all ${i === slide ? "w-6 bg-spark" : "w-1.5 bg-white/40"}`}
                  />
                ))}
              </div>
            </div>
          </button>

          {/* summary */}
          <div className="flex flex-col p-7 lg:col-span-2">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-spark/30 bg-spark/10 px-3 py-1 text-[11px] font-semibold text-spark">
                <Sparkles size={12} /> Ana proje
              </span>
              <span className="rounded-full border border-white/10 px-3 py-1 text-[11px] text-slate-400">
                Genel Müdür · Mimari & Geliştirme
              </span>
            </div>
            <h3 className="font-display text-3xl font-bold text-white">{project.title}</h3>
            <p className="mt-1 text-sm font-medium text-violet-300">{project.subtitle}</p>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">{project.description}</p>

            <div className="mt-6 grid grid-cols-4 gap-3 border-y border-white/10 py-4">
              {project.metrics.map((m) => (
                <div key={m.v}>
                  <div className="font-display text-xl font-bold text-white">{m.k}</div>
                  <div className="mt-0.5 text-[10px] leading-tight text-slate-500">{m.v}</div>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="rounded-md bg-violet-500/10 px-2 py-1 font-mono text-[11px] text-violet-300">
                  {tag}
                </span>
              ))}
            </div>

            <button
              onClick={onClick}
              className="mt-auto inline-flex items-center gap-2 self-start pt-6 text-sm font-semibold text-spark transition hover:gap-3"
            >
              Mimariyi ve tech stack'i incele <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </SpotlightCard>
    </Reveal>
  );
};

/* --- Featured (browser-mockup) card --- */
const FeaturedCard = ({ project, onClick, index }) => (
  <Reveal delay={(index % 2) * 0.08}>
    <SpotlightCard
      onClick={onClick}
      className="group h-full cursor-pointer overflow-hidden rounded-2xl glass transition duration-300 hover:-translate-y-1.5"
    >
      {/* browser chrome preview */}
      <div className={`relative overflow-hidden bg-gradient-to-br ${project.accent}`}>
        <div className="flex items-center gap-2 border-b border-white/10 bg-ink-950/40 px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="ml-2 flex-1 truncate rounded-md bg-ink-950/50 px-3 py-1 font-mono text-[11px] text-slate-300">
            {project.domain}
          </span>
        </div>
        <div className="relative h-44 overflow-hidden">
          {project.images ? (
            <img
              src={project.images[0]}
              alt={project.title}
              loading="lazy"
              className="h-full w-full object-cover object-top opacity-90 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
            />
          ) : (
            <div className="grid h-full place-items-center dotgrid">
              <span className="text-5xl drop-shadow-lg transition-transform duration-500 group-hover:scale-110">
                {project.emoji}
              </span>
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-900/70 via-transparent to-transparent" />
          <span
            className={`absolute right-3 top-3 flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold backdrop-blur ${
              project.kind === "live"
                ? "bg-emerald-400/20 text-emerald-200"
                : "bg-ink-950/50 text-slate-200"
            }`}
          >
            {project.kind === "live" ? (
              <>
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Canlı
              </>
            ) : (
              <>
                <Lock size={10} /> İç Sistem
              </>
            )}
          </span>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-3 flex flex-wrap gap-2">
          {project.tags.slice(0, 4).map((tag, i) => (
            <span key={i} className="rounded-md bg-violet-500/10 px-2 py-1 font-mono text-[11px] text-violet-300">
              {tag}
            </span>
          ))}
        </div>
        <h3 className="font-display text-lg font-bold leading-snug text-white">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-400">{project.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="inline-flex items-center gap-1 text-sm font-medium text-spark">
            Detayları gör <ArrowRight size={14} />
          </span>
          {project.kind === "live" && (
            <span className="inline-flex items-center gap-1 text-xs text-slate-500">
              <Globe size={13} /> Ziyaret et
            </span>
          )}
        </div>
      </div>
    </SpotlightCard>
  </Reveal>
);

/* --- Other (image) card --- */
const ImageCard = ({ project, onClick, index }) => (
  <Reveal delay={(index % 4) * 0.06}>
    <SpotlightCard
      onClick={onClick}
      className="group h-full cursor-pointer overflow-hidden rounded-2xl glass transition duration-300 hover:-translate-y-1.5"
    >
      <div className="relative h-36 overflow-hidden">
        <img
          src={project.thumbnail}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover opacity-75 transition duration-700 group-hover:scale-110 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/20 to-transparent" />
      </div>
      <div className="p-5">
        <div className="mb-2 flex flex-wrap gap-1.5">
          {project.tags.slice(0, 2).map((tag, i) => (
            <span key={i} className="rounded bg-violet-500/10 px-1.5 py-0.5 font-mono text-[10px] text-violet-300">
              {tag}
            </span>
          ))}
        </div>
        <h3 className="font-display text-sm font-bold leading-snug text-white">{project.title}</h3>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{project.description}</p>
      </div>
    </SpotlightCard>
  </Reveal>
);

/* --- Project modal --- */
const ProjectModal = ({ project, onClose }) => {
  const hasImages = project.images && project.images.length > 0;
  const [slide, setSlide] = useState(0);
  const next = () => setSlide((s) => (s + 1) % project.images.length);
  const prev = () => setSlide((s) => (s === 0 ? project.images.length - 1 : s - 1));

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (hasImages && e.key === "ArrowRight") next();
      if (hasImages && e.key === "ArrowLeft") prev();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[80] grid place-items-center overflow-y-auto bg-ink-950/80 p-4 backdrop-blur-md"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 10 }}
        transition={{ type: "spring", stiffness: 260, damping: 26 }}
        onClick={(e) => e.stopPropagation()}
        className={`relative my-8 w-full overflow-hidden rounded-3xl border border-white/10 bg-ink-900 ${
          project.kind === "flagship" ? "max-w-4xl" : "max-w-3xl"
        }`}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-20 grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-ink-950/60 text-slate-300 transition hover:text-white"
          aria-label="Kapat"
        >
          <X size={16} />
        </button>

        {hasImages ? (
          <div className="relative aspect-video w-full bg-ink-950">
            <AnimatePresence mode="wait">
              <motion.img
                key={slide}
                src={project.images[slide]}
                alt=""
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="h-full w-full object-contain"
              />
            </AnimatePresence>
            {project.images.length > 1 && (
              <>
                <button
                  onClick={prev}
                  className="absolute left-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-white/10 bg-ink-950/70 text-white transition hover:bg-ink-800"
                  aria-label="Önceki"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={next}
                  className="absolute right-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-white/10 bg-ink-950/70 text-white transition hover:bg-ink-800"
                  aria-label="Sonraki"
                >
                  <ChevronRight size={18} />
                </button>
                <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
                  {project.images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setSlide(i)}
                      className={`h-1.5 rounded-full transition-all ${
                        i === slide ? "w-6 bg-spark" : "w-1.5 bg-white/30"
                      }`}
                      aria-label={`Görsel ${i + 1}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        ) : (
          <div className={`relative bg-gradient-to-br ${project.accent}`}>
            <div className="flex items-center gap-2 border-b border-white/10 bg-ink-950/40 px-5 py-3">
              <span className="h-3 w-3 rounded-full bg-white/20" />
              <span className="h-3 w-3 rounded-full bg-white/20" />
              <span className="h-3 w-3 rounded-full bg-white/20" />
              <span className="ml-2 flex-1 truncate rounded-md bg-ink-950/50 px-3 py-1.5 font-mono text-xs text-slate-300">
                {project.domain}
              </span>
            </div>
            <div className="grid h-44 place-items-center dotgrid">
              <span className="text-7xl drop-shadow-lg">{project.emoji}</span>
            </div>
          </div>
        )}

        <div className="p-7">
          <div className="mb-4 flex flex-wrap gap-2">
            {project.tags.map((tag, i) => (
              <span key={i} className="rounded-md bg-violet-500/10 px-2 py-1 font-mono text-[11px] text-violet-300">
                {tag}
              </span>
            ))}
          </div>
          <h3 className="font-display text-2xl font-bold text-white">{project.title}</h3>
          {project.subtitle && <p className="mt-1 text-sm font-medium text-violet-300">{project.subtitle}</p>}
          {project.domain && project.kind !== "flagship" && (
            <div className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-400">
              {project.kind === "live" ? <Globe size={12} /> : <Lock size={12} />} {project.domain}
            </div>
          )}
          <p className="mt-4 leading-relaxed text-slate-400">{project.fullDescription}</p>

          {project.highlights && (
            <div className="mt-7">
              <h4 className="mb-3 font-display text-sm font-bold uppercase tracking-widest text-slate-300">
                Öne çıkanlar
              </h4>
              <ul className="space-y-2.5">
                {project.highlights.map((h, i) => (
                  <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-slate-400">
                    <Check size={15} className="mt-0.5 shrink-0 text-emerald-400" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.stackGroups && (
            <div className="mt-7">
              <h4 className="mb-3 font-display text-sm font-bold uppercase tracking-widest text-slate-300">
                Tech stack
              </h4>
              <div className="grid gap-3 sm:grid-cols-2">
                {project.stackGroups.map((g) => {
                  const Icon = g.icon;
                  return (
                    <div key={g.title} className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                      <div className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-white">
                        <Icon size={15} className="text-violet-300" /> {g.title}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {g.items.map((x) => (
                          <span key={x} className="rounded bg-white/5 px-2 py-0.5 font-mono text-[11px] text-slate-300">
                            {x}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-violet-400/60 hover:bg-white/5"
              >
                <Github size={16} /> Kaynak Kod
              </a>
            )}
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-spark px-5 py-2.5 text-sm font-bold text-ink-950 transition hover:bg-amber-300"
              >
                Siteyi Ziyaret Et <ExternalLink size={15} />
              </a>
            )}
            {project.kind === "internal" && (
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 text-sm font-medium text-slate-400">
                <Lock size={15} /> İç sistem · yetkiyle erişilir
              </span>
            )}
            {project.kind === "flagship" && (
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 text-sm font-medium text-slate-400">
                <Rocket size={15} /> Bağlantı yakında paylaşılacak
              </span>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Projects = () => {
  const [active, setActive] = useState(null);
  return (
    <section id="projects" className="relative px-5 py-28">
      <div className="mx-auto max-w-6xl">
        <Heading index="03" kicker="Seçili işler" title="Projelerim" />

        {/* Flagship */}
        <FlagshipCard project={flagship} onClick={() => setActive(flagship)} />

        {/* Featured — recent production systems & client sites */}
        <Reveal className="mb-5 mt-16 flex items-center gap-2 text-sm font-medium text-slate-400">
          <Sparkles size={15} className="text-spark" /> İç sistemler & müşteri projeleri
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((proj, index) => (
            <FeaturedCard key={index} project={proj} index={index} onClick={() => setActive(proj)} />
          ))}
        </div>

        {/* Others */}
        <Reveal className="mb-5 mt-16 flex items-center gap-2 text-sm font-medium text-slate-400">
          <Database size={15} className="text-violet-400" /> Analiz & kişisel projeler
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((proj, index) => (
            <ImageCard key={index} project={proj} index={index} onClick={() => setActive(proj)} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && <ProjectModal project={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/*  Contact                                                           */
/* ------------------------------------------------------------------ */
const contacts = [
  { icon: Mail, label: "E-posta", value: "kayaozgurkaan@gmail.com", href: "mailto:kayaozgurkaan@gmail.com" },
  { icon: Linkedin, label: "LinkedIn", value: "in/ozgurkaankaya", href: "https://www.linkedin.com/in/ozgurkaankaya/" },
  { icon: Phone, label: "Telefon", value: "0544 811 55 31", href: "tel:05448115531" },
  { icon: Github, label: "GitHub", value: "@odoublek", href: "https://github.com/odoublek" },
];

const topics = [
  "Seyahat & turizm teknolojisi",
  "İş ortaklığı & tedarikçi entegrasyonu",
  "Kurumsal web siteleri",
  "İç sistemler & otomasyon",
  "Veri analizi & raporlama",
];

const Contact = () => (
  <section id="contact" className="relative px-5 py-28">
    <div className="mx-auto max-w-6xl">
      <Heading index="04" kicker="İletişim" title="Birlikte çalışalım" />

      <div className="grid gap-6 lg:grid-cols-5">
        {/* pitch */}
        <Reveal className="lg:col-span-3">
          <div className="relative h-full overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.05] to-transparent p-8 sm:p-10">
            <div className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full bg-violet-600/20 blur-[100px]" />
            <div className="relative">
              <h3 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
                Bir sonraki projeniz için <span className="text-gradient">doğru çözümü</span> birlikte kuralım.
              </h3>
              <p className="mt-5 max-w-xl leading-relaxed text-slate-400">
                İş ortaklığı, seyahat platformu entegrasyonları ya da işletmeniz için web ve yazılım
                çözümleri hakkında konuşmak isterseniz bana doğrudan ulaşabilirsiniz. Mesajlarınıza
                en kısa sürede dönüş yapıyorum.
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {topics.map((t) => (
                  <span
                    key={t}
                    className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-300"
                  >
                    <Check size={12} className="text-emerald-400" /> {t}
                  </span>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Magnetic
                  href="mailto:kayaozgurkaan@gmail.com"
                  className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-spark px-7 py-3.5 font-display text-sm font-bold text-ink-950 shadow-lg shadow-amber-500/20 transition-shadow hover:shadow-amber-500/40"
                >
                  <Mail size={16} /> E-posta gönder
                </Magnetic>
                <Magnetic
                  href="https://www.linkedin.com/in/ozgurkaankaya/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 font-display text-sm font-semibold text-white transition hover:border-violet-400/60 hover:bg-white/5"
                >
                  <Linkedin size={16} /> LinkedIn'de bağlan
                </Magnetic>
              </div>
            </div>
          </div>
        </Reveal>

        {/* channels */}
        <Reveal delay={0.1} className="lg:col-span-2">
          <div className="flex h-full flex-col gap-3">
            {contacts.map((c) => {
              const Icon = c.icon;
              const ext = c.href.startsWith("http");
              return (
                <a
                  key={c.label}
                  href={c.href}
                  {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex flex-1 items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] px-5 py-4 transition hover:border-violet-400/50 hover:bg-white/5"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 text-violet-300 transition group-hover:text-spark">
                    <Icon size={19} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs text-slate-500">{c.label}</span>
                    <span className="block truncate text-sm font-semibold text-white">{c.value}</span>
                  </span>
                  <ArrowUpRight
                    size={17}
                    className="shrink-0 text-slate-600 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-spark"
                  />
                </a>
              );
            })}
            <div className="flex items-center gap-2 px-2 pt-1 text-xs text-slate-500">
              <MapPin size={13} /> İstanbul, Türkiye
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/*  Footer                                                            */
/* ------------------------------------------------------------------ */
const Footer = () => (
  <footer className="border-t border-white/10 px-5 py-10">
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
      <div className="flex items-center gap-3">
        <Logo className="h-9 w-9" />
        <div>
          <div className="font-display text-sm font-bold text-white">Özgür Kaan Kaya</div>
          <div className="text-xs text-slate-500">Genel Müdür · Metro Travel</div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        {contacts
          .filter((c) => c.label !== "Telefon")
          .map((c) => {
            const Icon = c.icon;
            const ext = c.href.startsWith("http");
            return (
              <a
                key={c.label}
                href={c.href}
                aria-label={c.label}
                {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-slate-400 transition hover:border-violet-400/50 hover:text-white"
              >
                <Icon size={16} />
              </a>
            );
          })}
      </div>
      <div className="text-xs text-slate-500">© {new Date().getFullYear()} Özgür Kaan Kaya</div>
    </div>
  </footer>
);

/* ------------------------------------------------------------------ */
/*  Root                                                              */
/* ------------------------------------------------------------------ */
const Portfolio = () => {
  const [phase, setPhase] = useState(() => (shouldPlayIntro() ? "intro" : "done")); // intro | leaving | done
  const leaveIntro = useCallback(() => setPhase((p) => (p === "intro" ? "leaving" : p)), []);
  const finishIntro = useCallback(() => {
    try {
      sessionStorage.setItem("okk-intro", "1");
    } catch (e) {
      // storage unavailable — intro simply plays again next visit
    }
    setPhase("done");
  }, []);

  return (
    <div className="grain relative min-h-screen overflow-x-clip font-sans">
      {phase !== "done" && <Intro leaving={phase === "leaving"} onLeave={leaveIntro} onDone={finishIntro} />}
      <Aurora />
      <CursorGlow />
      <div className="relative z-10">
        <Navbar introDone={phase === "done"} />
        <Hero ready={phase !== "intro"} />
        <Marquee />
        <About />
        <Experience />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </div>
  );
};

export default Portfolio;
