import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Mail, Menu, MousePointer2, X } from 'lucide-react';
import { navLinks, projects, skills, socials } from './data';

const particlePositions = [
  [7, 18, 0.8],
  [16, 72, 1.3],
  [25, 36, 1],
  [38, 82, 1.6],
  [46, 14, 0.9],
  [57, 58, 1.4],
  [64, 28, 1.1],
  [74, 77, 1.5],
  [83, 42, 1],
  [91, 20, 1.7],
  [12, 47, 1.2],
  [35, 63, 0.7],
  [69, 10, 1.45],
  [89, 66, 0.95],
];

const fadeUp = {
  hidden: { opacity: 0, y: 48 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
  },
};

function ParticlesBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#05040a]">
      <div className="absolute left-1/2 top-0 h-[42rem] w-[42rem] -translate-x-1/2 rounded-full bg-fuchsia-600/20 blur-[140px]" />
      <div className="absolute bottom-0 right-0 h-[35rem] w-[35rem] rounded-full bg-cyan-500/10 blur-[130px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:42px_42px] opacity-30" />
      {particlePositions.map(([left, top, scale], index) => (
        <motion.span
          // Positions are deterministic so hydration and animation remain stable.
          key={`${left}-${top}`}
          className="absolute block rounded-full bg-white shadow-[0_0_18px_rgba(255,255,255,0.9)]"
          style={{
            left: `${left}%`,
            top: `${top}%`,
            width: `${scale * 5}px`,
            height: `${scale * 5}px`,
          }}
          animate={{
            y: [0, -18, 0],
            opacity: [0.25, 0.9, 0.25],
            scale: [1, 1.45, 1],
          }}
          transition={{
            duration: 3 + scale,
            repeat: Infinity,
            delay: index * 0.18,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const handleMove = (event) => {
      setPosition({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[90] hidden h-9 w-9 rounded-full border border-fuchsia-300/80 mix-blend-difference md:block"
        animate={{ x: position.x - 18, y: position.y - 18 }}
        transition={{ type: 'spring', stiffness: 420, damping: 34, mass: 0.4 }}
      />
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[91] hidden h-2 w-2 rounded-full bg-white md:block"
        animate={{ x: position.x - 4, y: position.y - 4 }}
        transition={{ type: 'spring', stiffness: 800, damping: 28, mass: 0.2 }}
      />
    </>
  );
}

function IntroAnimation() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-[#05040a]"
      initial={{ y: 0 }}
      exit={{
        y: '-100%',
        transition: { duration: 0.95, ease: [0.76, 0, 0.24, 1], delay: 0.55 },
      }}
    >
      <motion.div
        className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-fuchsia-300 to-transparent"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1, ease: 'easeInOut' }}
      />
      <motion.h1
        className="intro-text text-center text-6xl font-black uppercase tracking-[-0.09em] text-white sm:text-8xl md:text-[10rem]"
        initial={{ opacity: 0, y: 80, rotateX: -70 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        Hello
      </motion.h1>
      <motion.p
        className="absolute bottom-12 text-xs uppercase tracking-[0.55em] text-white/45"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.6 }}
      >
        Loading portfolio
      </motion.p>
    </motion.div>
  );
}

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-50 px-5 py-5 sm:px-8 lg:px-12">
        <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-white shadow-2xl shadow-black/20 backdrop-blur-xl">
          <a href="#home" className="group flex items-center gap-3" aria-label="Portfolio home">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-white text-sm font-black text-black transition-transform group-hover:rotate-12">
              GP
            </span>
            <span className="hidden text-sm font-semibold uppercase tracking-[0.28em] text-white/70 sm:block">
              Portfolio
            </span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                className="text-sm uppercase tracking-[0.24em] text-white/62 transition hover:text-white"
                href={link.href}
              >
                {link.label}
              </a>
            ))}
          </div>

          <button
            className="group grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-white/10 transition hover:bg-white hover:text-black"
            type="button"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((value) => !value)}
          >
            {isOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.aside
            className="fixed inset-0 z-40 flex items-center justify-center bg-[#08060f]/95 px-6 text-white backdrop-blur-2xl"
            initial={{ clipPath: 'circle(0% at 93% 7%)' }}
            animate={{ clipPath: 'circle(150% at 93% 7%)' }}
            exit={{ clipPath: 'circle(0% at 93% 7%)' }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="grid w-full max-w-6xl gap-12 md:grid-cols-[1fr_0.7fr] md:items-end">
              <div className="space-y-4">
                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    className="block overflow-hidden text-5xl font-black uppercase tracking-[-0.06em] text-white transition hover:text-fuchsia-200 sm:text-7xl md:text-8xl"
                    initial={{ opacity: 0, y: 80 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 40 }}
                    transition={{ delay: 0.1 + index * 0.07, duration: 0.55 }}
                    onClick={closeMenu}
                  >
                    {link.label}
                  </motion.a>
                ))}
              </div>
              <motion.div
                className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-7"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 40 }}
                transition={{ delay: 0.34, duration: 0.55 }}
              >
                <p className="text-sm uppercase tracking-[0.35em] text-fuchsia-200">Available for work</p>
                <p className="mt-5 text-2xl font-semibold leading-tight text-white">
                  Creating smooth React interfaces, scroll animations, and portfolio experiences.
                </p>
              </motion.div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}

function HeroVisual() {
  return (
    <motion.div
      className="relative mx-auto aspect-square w-full max-w-[31rem]"
      initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 1, delay: 2.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="absolute inset-0 rounded-full border border-white/15 bg-gradient-to-br from-white/16 via-white/5 to-white/0 shadow-[0_0_80px_rgba(217,70,239,0.24)] backdrop-blur"
        animate={{ rotate: 360 }}
        transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute inset-8 rounded-full bg-[conic-gradient(from_120deg,#f0abfc,#22d3ee,#ffffff,#a78bfa,#f0abfc)] opacity-80 blur-sm"
        animate={{ rotate: -360 }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
      />
      <div className="absolute inset-16 rounded-full bg-[#05040a]" />
      <div className="absolute inset-20 grid place-items-center rounded-full border border-white/10 bg-white/[0.06] text-center backdrop-blur-2xl">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-white/50">Frontend</p>
          <p className="mt-3 text-5xl font-black tracking-[-0.08em] text-white sm:text-6xl">DEV</p>
        </div>
      </div>
      <motion.div
        className="absolute -right-2 top-14 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm font-semibold text-white shadow-2xl backdrop-blur-xl"
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        Motion UI
      </motion.div>
      <motion.div
        className="absolute -left-4 bottom-16 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm font-semibold text-white shadow-2xl backdrop-blur-xl"
        animate={{ y: [0, 14, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        React JS
      </motion.div>
    </motion.div>
  );
}

function Hero() {
  return (
    <section id="home" className="section-shell min-h-screen pt-32">
      <div className="grid min-h-[calc(100vh-8rem)] items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <motion.p
            className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-fuchsia-100"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 2.05 }}
          >
            <MousePointer2 size={15} />
            Animated portfolio
          </motion.p>
          <motion.h1
            className="max-w-4xl text-6xl font-black uppercase leading-[0.86] tracking-[-0.095em] text-white sm:text-7xl md:text-8xl xl:text-[8.5rem]"
            initial={{ opacity: 0, y: 90 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 2.15, ease: [0.22, 1, 0.36, 1] }}
          >
            Creative React Developer
          </motion.h1>
          <motion.p
            className="mt-8 max-w-2xl text-lg leading-8 text-white/62"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.32 }}
          >
            A modern portfolio template inspired by animated tutorial builds: dark cinematic
            visuals, floating particles, custom cursor, overlay navigation, and smooth Framer
            Motion reveals.
          </motion.p>
          <motion.div
            className="mt-10 flex flex-col gap-4 sm:flex-row"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.45 }}
          >
            <a className="primary-button" href="#work">
              View projects
              <ArrowUpRight size={20} />
            </a>
            <a className="secondary-button" href="#contact">
              Contact me
            </a>
          </motion.div>
        </div>
        <HeroVisual />
      </div>
      <motion.div
        className="pointer-events-none absolute bottom-10 left-1/2 hidden -translate-x-1/2 text-xs uppercase tracking-[0.45em] text-white/30 md:block"
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        Scroll
      </motion.div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section-shell">
      <motion.div
        className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.28 }}
      >
        <motion.div variants={fadeUp}>
          <p className="section-kicker">About</p>
          <h2 className="section-title">I build experiences that feel alive.</h2>
        </motion.div>
        <motion.div variants={fadeUp} className="space-y-7">
          <p className="text-xl leading-9 text-white/68">
            This portfolio focuses on the same feature set from the referenced React portfolio:
            animated entry screen, particle background, custom cursor, glassmorphism navigation,
            scroll reveals, skill badges, project cards, and a polished contact section.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {['Smooth animation system', 'Mobile responsive layout', 'Reusable React sections', 'Easy content editing'].map(
              (item) => (
                <div key={item} className="rounded-3xl border border-white/10 bg-white/[0.045] p-5 text-white/80">
                  {item}
                </div>
              ),
            )}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

function SkillsMarquee() {
  const duplicatedSkills = useMemo(() => [...skills, ...skills], []);

  return (
    <div className="overflow-hidden border-y border-white/10 py-6">
      <motion.div
        className="flex w-max gap-4"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
      >
        {duplicatedSkills.map((skill, index) => (
          <span key={`${skill}-${index}`} className="skill-pill">
            {skill}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function Work() {
  return (
    <section id="work" className="section-shell">
      <motion.div
        className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
      >
        <motion.div variants={fadeUp}>
          <p className="section-kicker">Selected work</p>
          <h2 className="section-title max-w-3xl">Projects with bold visuals and smooth interactions.</h2>
        </motion.div>
        <motion.a variants={fadeUp} className="secondary-button w-fit" href="#contact">
          Start a project
        </motion.a>
      </motion.div>

      <div className="grid gap-5 lg:grid-cols-3">
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
            className="project-card group"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-14 flex items-center justify-between">
              <span className="rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.28em] text-white/45">
                {project.category}
              </span>
              <span className="grid h-11 w-11 place-items-center rounded-full bg-white text-black transition group-hover:rotate-45">
                <ArrowUpRight size={20} />
              </span>
            </div>
            <h3 className="text-3xl font-black uppercase tracking-[-0.06em] text-white">{project.title}</h3>
            <p className="mt-5 leading-7 text-white/58">{project.description}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section-shell pb-12">
      <motion.div
        className="relative overflow-hidden rounded-[2.2rem] border border-white/10 bg-white/[0.045] p-7 shadow-2xl shadow-black/30 sm:p-10 lg:p-14"
        initial={{ opacity: 0, y: 70 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-fuchsia-500/20 blur-3xl" />
        <div className="relative grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <div>
            <p className="section-kicker">Contact</p>
            <h2 className="section-title max-w-3xl">Have an idea? Let&apos;s turn it into a standout website.</h2>
            <a className="primary-button mt-10 w-fit" href="mailto:hello@example.com">
              <Mail size={20} />
              hello@example.com
            </a>
          </div>
          <div className="space-y-4">
            {socials.map((social) => (
              <a
                key={social.label}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 px-5 py-4 text-white/70 transition hover:border-fuchsia-200/40 hover:text-white"
                href={social.href}
                target="_blank"
                rel="noreferrer"
              >
                {social.label}
                <ArrowUpRight size={18} />
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mx-auto flex max-w-7xl flex-col gap-5 px-5 pb-8 text-sm text-white/40 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
      <p>Built with React, Vite, Tailwind CSS, and Framer Motion.</p>
      <div className="flex gap-4 uppercase tracking-[0.24em]">
        <span>GitHub</span>
        <span>LinkedIn</span>
        <span>Email</span>
      </div>
    </footer>
  );
}

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const { scrollYProgress } = useScroll();
  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowIntro(false), 1850);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden text-white selection:bg-fuchsia-300 selection:text-black">
      <ParticlesBackground />
      <CustomCursor />
      <motion.div
        className="fixed left-0 right-0 top-0 z-[70] h-1 origin-left bg-gradient-to-r from-fuchsia-300 via-white to-cyan-300"
        style={{ scaleX: progressScale }}
      />
      <AnimatePresence mode="wait">{showIntro && <IntroAnimation />}</AnimatePresence>
      <Navbar />
      <main>
        <Hero />
        <SkillsMarquee />
        <About />
        <Work />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
