import { useEffect, useRef, useState, useCallback } from 'react';
import {
  Cpu,
  Zap,
  Code2,
  Layers,
  Terminal,
  ChevronDown,
  Mail,
  Github,
  Linkedin,
  ExternalLink,
  Menu,
  X,
  CircuitBoard,
  MemoryStick,
  Radio,
  Binary,
  Gauge,
  Shield,
  Wifi,
  ArrowRight,
  MapPin,
  Phone,
  Send,
  Award,
  Briefcase,
  GraduationCap,
} from 'lucide-react';

/* ===== INTERSECTION OBSERVER HOOK ===== */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    );
    const children = el.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    children.forEach((child) => observer.observe(child));
    return () => observer.disconnect();
  }, []);
  return ref;
}

/* ===== COUNTER HOOK ===== */
function useCounter(end: number, duration = 2000) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [started, end, duration]);

  return { count, ref };
}

/* ===== SKILL BAR COMPONENT ===== */
function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const [width, setWidth] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setWidth(level), delay * 1000);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [level, delay]);

  return (
    <div ref={ref} className="mb-5">
      <div className="flex justify-between mb-2">
        <span className="font-rajdhani text-sm font-medium text-white/80">{name}</span>
        <span className="font-mono text-xs text-primary-400">{level}%</span>
      </div>
      <div className="skill-meter">
        <div className="skill-meter-fill" style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}

/* ===== 3D CHIP COMPONENT ===== */
function Chip3D() {
  const pins = Array.from({ length: 6 }, (_, i) => i);
  return (
    <div className="chip-3d w-48 h-48 md:w-64 md:h-64 mx-auto">
      <div className="chip-3d-inner relative w-full h-full">
        {/* Chip Body */}
        <div className="absolute inset-8 md:inset-10 bg-circuit-panel border border-primary-500/30 rounded-lg flex items-center justify-center glow-green">
          <div className="text-center">
            <Cpu className="w-8 h-8 md:w-12 md:h-12 text-primary-400 mx-auto mb-2" />
            <span className="font-mono text-[8px] md:text-[10px] text-primary-400 block">VPS-2025</span>
            <span className="font-mono text-[6px] md:text-[8px] text-primary-400/50 block">RTL/VLSI</span>
          </div>
        </div>
        {/* Left Pins */}
        {pins.map((i) => (
          <div
            key={`l${i}`}
            className="chip-pin chip-pin-left"
            style={{ top: `${20 + i * 12}%` }}
          />
        ))}
        {/* Right Pins */}
        {pins.map((i) => (
          <div
            key={`r${i}`}
            className="chip-pin chip-pin-right"
            style={{ top: `${20 + i * 12}%` }}
          />
        ))}
        {/* Top Pins */}
        {pins.slice(0, 4).map((i) => (
          <div
            key={`t${i}`}
            className="chip-pin chip-pin-top"
            style={{ left: `${25 + i * 15}%` }}
          />
        ))}
        {/* Bottom Pins */}
        {pins.slice(0, 4).map((i) => (
          <div
            key={`b${i}`}
            className="chip-pin chip-pin-bottom"
            style={{ left: `${25 + i * 15}%` }}
          />
        ))}
      </div>
    </div>
  );
}

/* ===== WAVEFORM COMPONENT ===== */
function Waveform() {
  return (
    <div className="waveform">
      {Array.from({ length: 20 }, (_, i) => (
        <div
          key={i}
          className="waveform-bar"
          style={{ animationDelay: `${i * 0.05}s` }}
        />
      ))}
    </div>
  );
}

/* ===== PARTICLES COMPONENT ===== */
function Particles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 30 }, (_, i) => (
        <div
          key={i}
          className="particle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 8}s`,
            animationDuration: `${6 + Math.random() * 6}s`,
          }}
        />
      ))}
    </div>
  );
}

/* ===== NAVBAR ===== */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = ['hero', 'about', 'skills', 'projects', 'experience', 'contact'];
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 200) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
  ];

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'nav-glass py-3' : 'py-4 bg-[#050505]/70 backdrop-blur-sm'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <a
          href="#hero"
          onClick={(e) => { e.preventDefault(); scrollTo('hero'); }}
          className="font-orbitron text-lg font-bold text-primary-400 text-glow flex items-center gap-2"
        >
          <Cpu className="w-5 h-5" />
          <span>VPS</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`nav-link font-rajdhani text-sm font-medium tracking-wider uppercase ${activeSection === item.id ? 'text-primary-400 active' : 'text-white/60 hover:text-primary-400'
                }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Mobile Toggle — always visible with green border */}
        <button
          className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg border border-primary-500/40 bg-primary-500/10 text-primary-400 hover:bg-primary-500/20 transition-all z-50"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Dark overlay behind mobile menu */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/70 backdrop-blur-sm z-[998]"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile Menu Drawer */}
      <div className={`md:hidden fixed top-0 right-0 h-screen w-72 bg-[#050505] border-l border-primary-500/30 transform transition-transform duration-300 ease-in-out z-[999] flex flex-col ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-primary-500/20">
          <div className="flex items-center gap-2 font-orbitron text-lg font-bold text-primary-400">
            <Cpu className="w-5 h-5" />
            <span>VPS</span>
          </div>
          <button
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-center w-9 h-9 rounded-lg border border-primary-500/30 bg-primary-500/10 text-primary-400 hover:bg-primary-500/20 transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Nav Items */}
        <div className="flex flex-col px-6 py-4 gap-1 flex-1 overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`flex items-center w-full text-left px-4 py-3.5 rounded-lg font-rajdhani text-base font-semibold tracking-wider uppercase transition-all duration-200 ${
                activeSection === item.id
                  ? 'text-primary-400 bg-primary-500/10 border border-primary-500/20'
                  : 'text-white/60 hover:text-primary-400 hover:bg-primary-500/5'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Drawer Footer */}
        <div className="px-6 py-5 border-t border-primary-500/10">
          <p className="font-mono text-[10px] text-primary-400/30 text-center">RTL DESIGN · EMBEDDED · ROBOTICS</p>
        </div>
      </div>
    </nav>
  );
}

/* ===== HERO SECTION ===== */
function HeroSection() {
  const [text, setText] = useState('');
  const fullText = 'RTL Design & Verification | Embedded Systems & Robotics';
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i <= fullText.length) {
        setText(fullText.slice(0, i));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 50);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const cursor = setInterval(() => setShowCursor((v) => !v), 530);
    return () => clearInterval(cursor);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-start sm:items-center justify-center overflow-hidden w-full">
      <Particles />
      <div className="circuit-bg" />

      {/* Morphing blobs — smaller on mobile */}
      <div className="absolute top-1/4 left-1/4 w-48 h-48 sm:w-96 sm:h-96 morph-blob rounded-full floating-1" />
      <div className="absolute bottom-1/4 right-1/4 w-32 h-32 sm:w-64 sm:h-64 morph-blob rounded-full floating-3" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20 pb-10 sm:pt-0 sm:pb-0">
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-12 items-center min-h-screen lg:min-h-0 lg:py-32">
          {/* Left Content */}
          <div className="text-center lg:text-left flex flex-col items-center lg:items-start">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border border-primary-500/20 bg-primary-500/5 mb-4 sm:mb-6 animate-fade-in">
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-primary-400 animate-pulse" />
              <span className="font-mono text-[10px] sm:text-xs text-primary-400">SYSTEM ONLINE</span>
            </div>

            {/* Name — scales from 2xl on phones up to 7xl on desktop */}
            <h1 className="font-orbitron text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-3 sm:mb-4 leading-tight">
              <span className="text-white">VARUN</span>
              <br />
              <span className="gradient-text">PRASAD S</span>
            </h1>

            {/* Typewriter — clamps overflow on very small screens */}
            <div className="w-full mb-4 sm:mb-6 overflow-hidden">
              <p className="font-rajdhani text-sm sm:text-lg md:text-xl text-primary-400 font-medium truncate">
                {text}
                <span className={`text-primary-400 ${showCursor ? 'opacity-100' : 'opacity-0'}`}>|</span>
              </p>
            </div>

            {/* Description */}
            <p className="font-rajdhani text-sm sm:text-base text-white/50 max-w-xs sm:max-w-lg mb-6 sm:mb-8 mx-auto lg:mx-0 leading-relaxed">
              Entry-level VLSI Design &amp; Verification Engineer &amp; Embedded Systems Enthusiast.
              Experienced in RTL design using Verilog/SystemVerilog and building real-time IoT-enabled robotic applications.
            </p>

            {/* Buttons — compact side-by-side on mobile */}
            <div className="flex flex-row gap-3 w-full justify-center lg:justify-start mb-6 sm:mb-8">
              <a
                href="#projects"
                onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="group inline-flex items-center justify-center gap-1.5 flex-1 sm:flex-none sm:px-8 py-2.5 sm:py-3 bg-primary-500 text-circuit-dark font-rajdhani font-semibold text-sm rounded-lg hover:bg-primary-400 transition-all duration-300 glow-green-strong"
              >
                View Projects
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="inline-flex items-center justify-center gap-1.5 flex-1 sm:flex-none sm:px-8 py-2.5 sm:py-3 border border-primary-500/30 text-primary-400 font-rajdhani font-semibold text-sm rounded-lg hover:bg-primary-500/10 transition-all duration-300"
              >
                <Mail className="w-3.5 h-3.5" />
                Get In Touch
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-5 sm:gap-6 justify-center lg:justify-start">
              <a href="https://github.com/VarunPrasad07/" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-primary-400 transition-colors p-1">
                <Github className="w-5 h-5 sm:w-6 sm:h-6" />
              </a>
              <a href="https://www.linkedin.com/in/varunprasad07/" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-primary-400 transition-colors p-1">
                <Linkedin className="w-5 h-5 sm:w-6 sm:h-6" />
              </a>
              <a href="mailto:varunssvk543@gmail.com" className="text-white/40 hover:text-primary-400 transition-colors p-1">
                <Mail className="w-5 h-5 sm:w-6 sm:h-6" />
              </a>
            </div>
          </div>

          {/* Right - 3D Chip (only on lg+) */}
          <div className="hidden lg:flex justify-center">
            <Chip3D />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce-slow">
        <span className="font-mono text-[10px] text-primary-400/50">SCROLL</span>
        <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-primary-400/50" />
      </div>
    </section>
  );
}

/* ===== ABOUT SECTION ===== */
function AboutSection() {
  const sectionRef = useReveal();
  const expCounter = useCounter(2, 2000);
  const projCounter = useCounter(25, 2000);
  const techCounter = useCounter(8, 2000);

  return (
    <section id="about" className="relative py-24 md:py-32" ref={sectionRef}>
      <div className="circuit-bg" style={{ opacity: 0.03 }} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 reveal">
          <span className="font-mono text-xs text-primary-400 tracking-widest">// ABOUT_ME</span>
          <h2 className="font-orbitron text-3xl md:text-4xl font-bold mt-3 gradient-text glitch-hover cursor-default" data-text="Who I Am">
            Who I Am
          </h2>
          <div className="w-20 h-1 bg-primary-500 mx-auto mt-4 glow-green" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Visual */}
          <div className="reveal-left">
            <div className="relative">
              {/* Terminal Window */}
              <div className="border border-primary-500/20 rounded-xl overflow-hidden bg-circuit-panel/80 backdrop-blur-sm relative z-10 scan-line">
                {/* Terminal Header */}
                <div className="flex items-center gap-2 px-4 py-3 border-b border-primary-500/10">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-primary-400/80" />
                  <span className="font-mono text-[10px] text-white/30 ml-2">varun@rtl-embedded:~</span>
                </div>
                {/* Terminal Body */}
                <div className="p-6 font-mono text-sm leading-relaxed">
                  <p className="text-primary-400">$ whoami</p>
                  <p className="text-white/70 mt-1">Varun Prasad S</p>
                  <p className="text-primary-400 mt-3">$ cat /etc/profession</p>
                  <p className="text-white/70 mt-1">RTL Design &amp; Verification Engineer</p>
                  <p className="text-white/70">Embedded Systems &amp; Robotics Enthusiast</p>
                  <p className="text-primary-400 mt-3">$ uname -a</p>
                  <p className="text-white/70 mt-1">VLSI v1.0 | IoT Robotics Framework</p>
                  <p className="text-primary-400 mt-3">$ ls ~/skills/</p>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {['RTL', 'FSM', 'AMBA', 'Arduino', 'ESP8266', 'IoT', 'Robotics'].map((tag) => (
                      <span key={tag} className="px-2 py-0.5 text-[10px] border border-primary-500/20 text-primary-400 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="text-primary-400 mt-3">$ echo $STATUS</p>
                  <p className="text-primary-400 mt-1 animate-pulse">Ready to contribute_</p>
                </div>
              </div>

              {/* Decorative circuit nodes */}
              <div className="absolute -top-3 -left-3 circuit-node" />
              <div className="absolute -bottom-3 -right-3 circuit-node" />
            </div>
          </div>

          {/* Right - Content */}
          <div className="reveal-right">
            <h3 className="font-orbitron text-xl font-semibold text-white mb-4">
              From Silicon Design to Intelligent Robotics
            </h3>
            <p className="font-rajdhani text-white/60 leading-relaxed mb-4">
              I am an entry-level RTL Design &amp; Verification Engineer with strong hands-on
              experience in Verilog/SystemVerilog and protocol-based design. I also have a deep
              passion for Embedded Systems and Robotics, creating real-time IoT-enabled robotic
              applications using Arduino UNO and ESP8266 NodeMCU platforms.
            </p>
            <p className="font-rajdhani text-white/60 leading-relaxed mb-4">
              My expertise spans from designing AHB-to-APB bridges and building approximate MAC units,
              to coordinating multiple hardware modules within a single embedded environment. I'm experienced
              in GPIO interfacing, PWM motor control, UART serial communication, and Wi-Fi-enabled IoT communication.
            </p>
            <p className="font-rajdhani text-white/60 leading-relaxed mb-6">
              Whether it is ensuring every clock cycle matters in an RTL design, or integrating sensors
              and actuators for autonomous and gesture-controlled robotic systems, I thrive on creating
              efficient, responsive, and innovative hardware solutions.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div ref={expCounter.ref} className="card-3d group">
                <div className="card-3d-inner text-center p-4 border border-primary-500/10 rounded-lg bg-circuit-panel/30 hover:border-primary-500/50 hover:bg-primary-500/5 transition-all duration-300 relative overflow-hidden h-full flex flex-col justify-center">
                  <div className="card-3d-reflection" />
                  <span className="font-orbitron text-2xl md:text-3xl font-bold text-primary-400 group-hover:text-glow transition-all">{expCounter.count}+</span>
                  <p className="font-rajdhani text-xs text-white/40 mt-1 group-hover:text-white/80 transition-all">Internships</p>
                </div>
              </div>
              <div ref={projCounter.ref} className="card-3d group">
                <div className="card-3d-inner text-center p-4 border border-primary-500/10 rounded-lg bg-circuit-panel/30 hover:border-primary-500/50 hover:bg-primary-500/5 transition-all duration-300 relative overflow-hidden h-full flex flex-col justify-center">
                  <div className="card-3d-reflection" />
                  <span className="font-orbitron text-2xl md:text-3xl font-bold text-primary-400 group-hover:text-glow transition-all">{projCounter.count}+</span>
                  <p className="font-rajdhani text-xs text-white/40 mt-1 group-hover:text-white/80 transition-all">Projects</p>
                </div>
              </div>
              <div ref={techCounter.ref} className="card-3d group">
                <div className="card-3d-inner text-center p-4 border border-primary-500/10 rounded-lg bg-circuit-panel/30 hover:border-primary-500/50 hover:bg-primary-500/5 transition-all duration-300 relative overflow-hidden h-full flex flex-col justify-center">
                  <div className="card-3d-reflection" />
                  <span className="font-orbitron text-2xl md:text-3xl font-bold text-primary-400 group-hover:text-glow transition-all">{techCounter.count}+</span>
                  <p className="font-rajdhani text-xs text-white/40 mt-1 group-hover:text-white/80 transition-all">EDA Tools</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===== SKILLS SECTION ===== */
function SkillsSection() {
  const sectionRef = useReveal();

  const skillCategories = [
    {
      title: 'RTL Design & HDL',
      icon: <CircuitBoard className="w-5 h-5" />,
      skills: [
        { name: 'Verilog / SystemVerilog', level: 85 },
        { name: 'FSM Design (Moore & Mealy)', level: 82 },
        { name: 'Sequential & Combinational Logic', level: 80 },
        { name: 'AMBA AHB/APB Protocols', level: 78 },
        { name: 'RTL Simulation & Debug', level: 78 },
      ],
    },
    {
      title: 'Embedded Systems & Robotics',
      icon: <Cpu className="w-5 h-5" />,
      skills: [
        { name: 'Arduino UNO / ESP8266', level: 85 },
        { name: 'Sensor & Actuator Integration', level: 82 },
        { name: 'PWM Motor Control', level: 80 },
        { name: 'UART / Wi-Fi / MQTT IoT', level: 75 },
        { name: 'Real-time Embedded C', level: 70 },
      ],
    },
    {
      title: 'EDA Tools & Hardware',
      icon: <Layers className="w-5 h-5" />,
      skills: [
        { name: 'Vivado (Xilinx) / ISE', level: 80 },
        { name: 'Quartus Prime', level: 65 },
        { name: 'Waveform Analysis', level: 75 },
        { name: 'KiCad (Basic PCB/Schematics)', level: 60 },
        { name: 'Hardware-Software Integration', level: 78 },
      ],
    },
    {
      title: 'Software & Cloud',
      icon: <Terminal className="w-5 h-5" />,
      skills: [
        { name: 'C Programming', level: 65 },
        { name: 'Linux / Windows OS', level: 70 },
        { name: 'Git / Version Control', level: 62 },
        { name: 'Arduino IDE / Serial Debuggers', level: 80 },
        { name: 'Cloud-Connected IoT Apps', level: 72 },
      ],
    },
  ];

  return (
    <section id="skills" className="relative py-24 md:py-32 hex-grid" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <span className="font-mono text-xs text-primary-400 tracking-widest">// SKILL_MATRIX</span>
          <h2 className="font-orbitron text-3xl md:text-4xl font-bold mt-3 gradient-text">
            Technical Arsenal
          </h2>
          <div className="w-20 h-1 bg-primary-500 mx-auto mt-4 glow-green" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((cat, catIdx) => (
            <div
              key={cat.title}
              className={`reveal-scale stagger-${catIdx + 1} p-6 rounded-xl border border-primary-500/10 bg-circuit-panel/30 backdrop-blur-sm hover:border-primary-500/30 transition-all duration-500 scan-line`}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-primary-500/10 text-primary-400">
                  {cat.icon}
                </div>
                <h3 className="font-orbitron text-sm font-semibold text-white tracking-wider">
                  {cat.title}
                </h3>
              </div>
              {cat.skills.map((skill, idx) => (
                <SkillBar key={skill.name} name={skill.name} level={skill.level} delay={0.1 * idx + 0.2 * catIdx} />
              ))}
            </div>
          ))}
        </div>

        {/* Tech Icons Row */}
        <div className="mt-16 reveal">
          <div className="flex flex-wrap justify-center gap-8 md:gap-12">
            {[
              { icon: <Cpu className="w-8 h-8" />, label: 'MCU' },
              { icon: <MemoryStick className="w-8 h-8" />, label: 'FPGA' },
              { icon: <Radio className="w-8 h-8" />, label: 'Wireless' },
              { icon: <Binary className="w-8 h-8" />, label: 'HDL' },
              { icon: <Gauge className="w-8 h-8" />, label: 'RTOS' },
              { icon: <Shield className="w-8 h-8" />, label: 'Security' },
              { icon: <Wifi className="w-8 h-8" />, label: 'IoT' },
              { icon: <Code2 className="w-8 h-8" />, label: 'Firmware' },
            ].map((item, i) => (
              <div
                key={item.label}
                className={`flex flex-col items-center gap-2 text-white/20 hover:text-primary-400 transition-all duration-300 hover-lift floating-${(i % 5) + 1}`}
              >
                {item.icon}
                <span className="font-mono text-[10px]">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===== PROJECTS SECTION ===== */
function ProjectsSection() {
  const sectionRef = useReveal();

  const projects = [
    {
      title: 'Approximate MAC Unit for Image Processing',
      description: 'Designed and implemented an approximate Multiply–Accumulate (MAC) unit using Verilog targeting image-processing applications. Integrated Roba Multiplier (2016) architecture to reduce area and power with acceptable error metrics. Synthesised and simulated using Vivado and Xilinx ISE.',
      tags: ['Verilog', 'Vivado', 'Xilinx ISE', 'Roba Multiplier'],
      icon: <CircuitBoard className="w-6 h-6" />,
      color: 'from-primary-500/20 to-primary-600/5',
    },
    {
      title: 'IoT-Enabled Autonomous Robot',
      description: 'Developed an autonomous robotic platform using ESP8266 NodeMCU and Arduino UNO. Integrated multiple sensors for obstacle avoidance and path planning, alongside Wi-Fi connectivity for remote monitoring and control via MQTT protocol.',
      tags: ['Arduino UNO', 'ESP8266', 'IoT', 'Motor Control'],
      icon: <Cpu className="w-6 h-6" />,
      color: 'from-primary-500/20 to-primary-600/5',
    },
    {
      title: 'AHB to APB Bridge Design',
      description: 'Designed RTL for AMBA AHB-to-APB bridge supporting high-speed to low-power peripheral communication. Implemented FSM-based control logic for protocol translation. Verified read/write transactions through simulation and debugged timing issues using Xilinx ISE.',
      tags: ['Verilog', 'FSM', 'AMBA AHB/APB', 'Xilinx ISE'],
      icon: <Layers className="w-6 h-6" />,
      color: 'from-primary-500/20 to-primary-600/5',
    },
    {
      title: 'Gesture-Controlled Robotic System',
      description: 'Built a real-time gesture-controlled robotic system utilizing camera-based input and accelerometer data. Programmed embedded logic to translate hand movements into PWM signals for precise multi-axis motor control.',
      tags: ['Embedded C', 'Robotics', 'PWM', 'Hardware Integration'],
      icon: <Wifi className="w-6 h-6" />,
      color: 'from-primary-500/20 to-primary-600/5',
    },
    {
      title: '1×3 Router Design',
      description: 'Designed a 1×3 packet router with address-based data routing. Implemented arbitration and control logic using Verilog. Verified full functionality through RTL simulation in Vivado with directed testbenches.',
      tags: ['Verilog', 'Vivado', 'RTL', 'Arbitration'],
      icon: <Binary className="w-6 h-6" />,
      color: 'from-primary-500/20 to-primary-600/5',
    },
    {
      title: 'Smart Environmental Monitoring',
      description: 'Designed a cloud-connected embedded application for wireless environmental monitoring. Integrated various analog and digital sensors with ESP8266 to push real-time data to a central IoT dashboard for analysis.',
      tags: ['ESP8266', 'IoT Dashboard', 'Sensors', 'UART/I2C'],
      icon: <Radio className="w-6 h-6" />,
      color: 'from-primary-500/20 to-primary-600/5',
    },
  ];

  return (
    <section id="projects" className="relative py-24 md:py-32" ref={sectionRef}>
      <div className="circuit-bg" style={{ opacity: 0.03 }} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <span className="font-mono text-xs text-primary-400 tracking-widest">// PROJECT_REGISTRY</span>
          <h2 className="font-orbitron text-3xl md:text-4xl font-bold mt-3 gradient-text">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-primary-500 mx-auto mt-4 glow-green" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <div
              key={project.title}
              className={`card-3d reveal-scale stagger-${(idx % 8) + 1}`}
            >
              <div className="card-3d-inner relative p-6 rounded-xl border border-primary-500/10 bg-circuit-panel/30 backdrop-blur-sm hover:border-primary-500/30 transition-all duration-500 h-full group">
                <div className="card-3d-reflection" />

                {/* Icon */}
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary-500/20 to-primary-600/5 flex items-center justify-center text-primary-400 mb-4 group-hover:glow-green transition-all duration-500">
                  {project.icon}
                </div>

                {/* Title */}
                <h3 className="font-orbitron text-sm font-semibold text-white mb-3 group-hover:text-primary-400 transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="font-rajdhani text-sm text-white/50 leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-[10px] font-mono border border-primary-500/15 text-primary-400/70 rounded bg-primary-500/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* View Link */}
                <div className="mt-4 pt-4 border-t border-primary-500/5">
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] text-primary-400/50 group-hover:text-primary-400 transition-colors">
                    VIEW DETAILS <ExternalLink className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===== EXPERIENCE SECTION ===== */
function ExperienceSection() {
  const sectionRef = useReveal();

  const experiences = [
    {
      type: 'work',
      title: 'Embedded Systems & Robotics Engineer',
      org: 'Kiwistron',
      period: '2026 · Present',
      description: 'Currently working at Kiwistron in embedded systems and robotics. Involved in microcontroller-based system design, hardware interfacing, robotics integration, and real-time embedded programming with sensor and control logic development.',
      skills: ['Embedded C', 'Microcontrollers', 'Robotics', 'Sensor Integration', 'Hardware Interfacing'],
    },
    {
      type: 'work',
      title: 'VLSI Design & Verification Trainee',
      org: 'Maven Silicon Softech Pvt. Ltd',
      period: '2023 - 2025 · 1.9 yrs',
      description: 'Intensive 1.9-year industry training as a fresher in RTL Design & Verification. Designed FSM-based control logic, AMBA AHB/APB protocol modules, and approximate computing circuits using Verilog/SystemVerilog. Completed Advanced VLSI Design & Verification certification with simulation-driven debugging on Vivado and Xilinx ISE.',
      skills: ['Verilog', 'SystemVerilog', 'FSM Design', 'AMBA AHB/APB', 'Vivado', 'RTL Simulation'],
    },
    {
      type: 'education',
      title: 'B.E. – Electronics & Communication Engineering',
      org: 'K. Ramakrishnan College of Engineering, Tiruchirappalli',
      period: '2021 - 2025',
      description: 'Affiliated to Anna University. CGPA: 7.92 / 10. Capstone project on Approximate MAC Unit for image processing. Served as Class Representative for four academic years and organised department-level technical symposium events.',
      skills: ['VLSI Design', 'Digital Electronics', 'Verilog', 'Signal Processing'],
    },
    {
      type: 'education',
      title: 'Higher Secondary Certificate (HSC)',
      org: 'Eden Gardens Matric Higher Secondary School',
      period: '2019 - 2021',
      description: 'Percentage: 74.7%. Focused on Physics, Chemistry, Mathematics, and Computer Science fundamentals.',
      skills: ['Physics', 'Mathematics', 'Computer Science'],
    },
    {
      type: 'education',
      title: 'Secondary School Leaving Certificate (SSLC)',
      org: 'Annai Paruvathamma Matriculation School',
      period: '2017 - 2019',
      description: 'Percentage: 66.6%. Built a strong foundation in core science and mathematics subjects.',
      skills: ['Science', 'Mathematics', 'English'],
    },
  ];

  return (
    <section id="experience" className="relative py-24 md:py-32 hex-grid" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <span className="font-mono text-xs text-primary-400 tracking-widest">// SYSTEM_LOG</span>
          <h2 className="font-orbitron text-3xl md:text-4xl font-bold mt-3 gradient-text">
            Experience & Education
          </h2>
          <div className="w-20 h-1 bg-primary-500 mx-auto mt-4 glow-green" />
        </div>

        <div className="relative">
          {/* Timeline Line - Desktop */}
          <div className="hidden md:block timeline-line" />

          <div className="space-y-12">
            {experiences.map((exp, idx) => (
              <div
                key={exp.title}
                className={`reveal stagger-${(idx % 8) + 1} relative flex flex-col md:flex-row items-center gap-6`}
              >
                {/* Timeline Dot */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 z-10">
                  <div className="timeline-dot" />
                </div>

                {/* Content - Alternating sides */}
                <div className={`w-full md:w-1/2 ${idx % 2 === 0 ? 'md:pr-12' : 'md:pl-12 md:ml-auto'}`}>
                  <div className="p-6 rounded-xl border border-primary-500/10 bg-circuit-panel/30 backdrop-blur-sm hover:border-primary-500/30 transition-all duration-500 tilt-hover data-stream">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`p-2 rounded-lg ${exp.type === 'work' ? 'bg-primary-500/10 text-primary-400' : 'bg-blue-500/10 text-blue-400'}`}>
                        {exp.type === 'work' ? <Briefcase className="w-4 h-4" /> : <GraduationCap className="w-4 h-4" />}
                      </div>
                      <div>
                        <span className="font-mono text-[10px] text-primary-400/60">{exp.period}</span>
                      </div>
                    </div>

                    <h3 className="font-orbitron text-sm font-semibold text-white mb-1">
                      {exp.title}
                    </h3>
                    <p className="font-rajdhani text-sm text-primary-400/70 mb-3">{exp.org}</p>
                    <p className="font-rajdhani text-sm text-white/50 leading-relaxed mb-4">
                      {exp.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-0.5 text-[10px] font-mono border border-primary-500/15 text-primary-400/60 rounded"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Mobile Timeline Dot */}
                <div className="md:hidden absolute left-5 top-0">
                  <div className="timeline-dot" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===== CERTIFICATIONS SECTION ===== */
function CertificationsSection() {
  const sectionRef = useReveal();

  const certs = [
    { name: 'Advanced VLSI Design & Verification', org: 'Maven Silicon Softech Pvt. Ltd', year: '2025' },
    { name: 'PMKVY – VLSI Engineer', org: 'Electronics Sector Skill Council of India', year: '2025' },
  ];

  return (
    <section className="relative py-16" ref={sectionRef}>
      <div className="section-divider mb-16" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 reveal">
          <span className="font-mono text-xs text-primary-400 tracking-widest">// CERTIFICATIONS</span>
          <h2 className="font-orbitron text-2xl md:text-3xl font-bold mt-3 gradient-text">
            Credentials
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {certs.map((cert, idx) => (
            <div
              key={cert.name}
              className={`w-full sm:w-[calc(50%-12px)] max-w-sm reveal-scale stagger-${idx + 1} p-6 rounded-xl border border-primary-500/10 bg-circuit-panel/30 hover:border-primary-500/30 transition-all duration-500 hover-lift text-center flex flex-col items-center justify-center`}
            >
              <Award className="w-10 h-10 text-primary-400 mx-auto mb-4" />
              <h4 className="font-orbitron text-sm font-semibold text-white mb-2">{cert.name}</h4>
              <p className="font-rajdhani text-sm text-white/40">{cert.org}</p>
              <span className="font-mono text-[10px] text-primary-400/50 mt-3 block bg-primary-500/10 px-3 py-1 rounded-full">{cert.year}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===== CONTACT SECTION ===== */
function ContactSection() {
  const sectionRef = useReveal();
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setFormState({ name: '', email: '', message: '' });
  }, []);

  return (
    <section id="contact" className="relative py-24 md:py-32" ref={sectionRef}>
      <div className="circuit-bg" style={{ opacity: 0.03 }} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <span className="font-mono text-xs text-primary-400 tracking-widest">// ESTABLISH_CONNECTION</span>
          <h2 className="font-orbitron text-3xl md:text-4xl font-bold mt-3 gradient-text">
            Get In Touch
          </h2>
          <div className="w-20 h-1 bg-primary-500 mx-auto mt-4 glow-green" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info — shows second on mobile, first on desktop */}
          <div className="reveal-left order-2 lg:order-1">
            <h3 className="font-orbitron text-lg font-semibold text-white mb-4">
              Let's Build Something Together
            </h3>
            <p className="font-rajdhani text-white/50 leading-relaxed mb-8">
              Whether you need an embedded system designed, a VLSI solution architected,
              or want to collaborate on cutting-edge hardware projects - I'm always open
              to new opportunities and ideas.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4 bg-circuit-panel/30 p-4 rounded-xl border border-primary-500/10 hover:border-primary-500/30 transition-all group">
                <div className="p-2 rounded-lg bg-primary-500/10 text-primary-400 group-hover:glow-green transition-all">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-mono text-[10px] text-white/30 tracking-wider mb-0.5">EMAIL</p>
                  <p className="font-rajdhani text-sm text-white/80">varunssvk543@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-circuit-panel/30 p-4 rounded-xl border border-primary-500/10 hover:border-primary-500/30 transition-all group">
                <div className="p-2 rounded-lg bg-primary-500/10 text-primary-400 group-hover:glow-green transition-all">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-mono text-[10px] text-white/30 tracking-wider mb-0.5">LOCATION</p>
                  <p className="font-rajdhani text-sm text-white/80">Perambalur, Tamil Nadu</p>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-circuit-panel/30 p-4 rounded-xl border border-primary-500/10 hover:border-primary-500/30 transition-all group">
                <div className="p-2 rounded-lg bg-primary-500/10 text-primary-400 group-hover:glow-green transition-all">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-mono text-[10px] text-white/30 tracking-wider mb-0.5">PHONE</p>
                  <p className="font-rajdhani text-sm text-white/80">+91 95666 22885</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 mt-8">
              <a href="https://github.com/VarunPrasad07/" target="_blank" rel="noopener noreferrer" className="p-3 rounded-lg border border-primary-500/20 text-primary-400/60 hover:text-primary-400 hover:border-primary-500/40 transition-all">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/in/varunprasad07/" target="_blank" rel="noopener noreferrer" className="p-3 rounded-lg border border-primary-500/20 text-primary-400/60 hover:text-primary-400 hover:border-primary-500/40 transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="mailto:varunssvk543@gmail.com" className="p-3 rounded-lg border border-primary-500/20 text-primary-400/60 hover:text-primary-400 hover:border-primary-500/40 transition-all">
                <Mail className="w-5 h-5" />
              </a>
            </div>

            {/* Waveform */}
            <div className="mt-8">
              <Waveform />
            </div>
          </div>

          {/* Contact Form — shows first on mobile, second on desktop */}
          <div className="reveal-right order-1 lg:order-2">
            <form onSubmit={handleSubmit} className="space-y-5 bg-circuit-panel/20 p-6 sm:p-8 rounded-2xl border border-primary-500/10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="font-mono text-[10px] text-primary-400/80 tracking-wider block mb-2">NAME</label>
                  <input
                    type="text"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="input-circuit w-full px-4 py-3 rounded-lg font-rajdhani text-sm text-white focus:outline-none focus:border-primary-400 transition-colors bg-black/40"
                    placeholder="Your Name"
                    required
                  />
                </div>
                <div>
                  <label className="font-mono text-[10px] text-primary-400/80 tracking-wider block mb-2">EMAIL</label>
                  <input
                    type="email"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="input-circuit w-full px-4 py-3 rounded-lg font-rajdhani text-sm text-white focus:outline-none focus:border-primary-400 transition-colors bg-black/40"
                    placeholder="your@email.com"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="font-mono text-[10px] text-primary-400/80 tracking-wider block mb-2">MESSAGE</label>
                <textarea
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="input-circuit w-full px-4 py-3 rounded-lg font-rajdhani text-sm text-white h-28 resize-none focus:outline-none focus:border-primary-400 transition-colors bg-black/40"
                  placeholder="Your message..."
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-primary-500 text-circuit-dark font-rajdhani font-semibold rounded-lg hover:bg-primary-400 transition-all duration-300 glow-green-strong flex items-center justify-center gap-2"
              >
                {sent ? (
                  <>
                    <Zap className="w-4 h-4" />
                    Message Sent!
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Transmit Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===== FOOTER ===== */
function Footer() {
  return (
    <footer className="relative py-12 border-t border-primary-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-primary-400" />
            <span className="font-orbitron text-base font-bold text-primary-400">VPS</span>
          </div>

          <p className="font-rajdhani text-base text-white/60 text-center">
            Designed & Built by Varun Prasad S | Embedded in Silicon
          </p>

          <div className="flex items-center gap-6">
            <a href="https://github.com/VarunPrasad07/" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-primary-400 transition-colors"><Github className="w-5 h-5" /></a>
            <a href="https://www.linkedin.com/in/varunprasad07/" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-primary-400 transition-colors"><Linkedin className="w-5 h-5" /></a>
            <a href="mailto:varunssvk543@gmail.com" className="text-white/60 hover:text-primary-400 transition-colors"><Mail className="w-5 h-5" /></a>
          </div>
        </div>

        <div className="mt-8 text-center">
          <span className="font-mono text-xs text-primary-400/60">
            &copy; {new Date().getFullYear()} | ALL RIGHTS RESERVED | v2.0.0
          </span>
        </div>
      </div>
    </footer>
  );
}

/* ===== MAIN APP ===== */
function App() {
  return (
    <div className="bg-circuit-darker min-h-screen overflow-x-hidden w-full">
      <Navbar />
      <HeroSection />
      <div className="section-divider" />
      <AboutSection />
      <div className="section-divider" />
      <SkillsSection />
      <div className="section-divider" />
      <ProjectsSection />
      <div className="section-divider" />
      <ExperienceSection />
      <CertificationsSection />
      <div className="section-divider" />
      <ContactSection />
      <Footer />
    </div>
  );
}

export default App;
