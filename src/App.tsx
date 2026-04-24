/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  Bolt, 
  Lightbulb, 
  Settings, 
  Sun, 
  ShieldCheck, 
  Phone, 
  Mail, 
  MapPin, 
  Menu, 
  X, 
  ArrowRight,
  Zap,
  Smartphone,
  Cpu
} from "lucide-react";
import { useState, useEffect } from "react";

const services = [
  {
    title: "Instalaciones Eléctricas",
    desc: "Básicas y avanzadas: cuadros eléctricos, enchufes, iluminación y cableado estructurado.",
    icon: <Bolt className="w-8 h-8" />,
    details: ["Cuadros eléctricos", "Enchufes y tomas", "Cableado general"]
  },
  {
    title: "Averías y Mantenimiento",
    desc: "Diagnóstico y reparación de fallos eléctricos con rapidez y seguridad garantizada.",
    icon: <Zap className="w-8 h-8" />,
    details: ["Mantenimiento preventivo", "Reparación de cortocircuitos", "Urgencias"]
  },
  {
    title: "Iluminación LED y Smart",
    desc: "Instalación de iluminación eficiente y sistemas inteligentes controlados por voz o móvil.",
    icon: <Lightbulb className="w-8 h-8" />,
    details: ["Iluminación LED", "Control domótico", "Sensores de presencia"]
  },
  {
    title: "Energía Renovable",
    desc: "Instalación de paneles solares y soluciones para el ahorro energético doméstico.",
    icon: <Sun className="w-8 h-8" />,
    details: ["Paneles fotovoltaicos", "Baterías", "Auditoría energética"]
  }
];

const stats = [
  { label: "Experiencia", value: "Desde 2023" },
  { label: "Ubicación", value: "Barcelona" },
  { label: "Proyectos", value: "4-8 mensuales" },
  { label: "Calidad", value: "Garantizada" }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Inicio", href: "#home" },
    { name: "Servicios", href: "#services" },
    { name: "Sobre mí", href: "#about" },
    { name: "Contacto", href: "#contact" }
  ];

  return (
    <div className="min-h-screen bg-brand-bg text-white selection:bg-brand-accent selection:text-brand-bg overflow-x-hidden relative">
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-accent/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-accent/5 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03] animate-pulse" />
      </div>

      {/* Navigation */}
      <nav 
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled ? "glass-nav py-3 md:py-4" : "bg-transparent py-5 md:py-8"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="w-10 h-10 bg-brand-accent rounded-lg flex items-center justify-center shadow-[0_0_15px_-3px_rgba(255,215,0,0.5)]">
              <Bolt className="text-brand-bg w-6 h-6" />
            </div>
            <div>
              <p className="font-sans font-black text-xl tracking-tighter leading-none text-white italic">ADAM</p>
              <p className="text-[9px] uppercase font-mono text-brand-accent tracking-[0.3em] font-bold">ELECTR</p>
            </div>
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href}
                className="text-[10px] font-black uppercase tracking-[0.2em] hover:text-brand-accent transition-colors text-brand-muted/80"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact"
              className="bg-brand-accent hover:bg-white text-brand-bg px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all transform hover:scale-105 shadow-xl shadow-brand-accent/10"
            >
              Presupuesto
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-white p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-brand-bg/98 backdrop-blur-3xl pt-24 px-6 md:hidden flex flex-col justify-center items-center"
          >
            <div className="flex flex-col gap-10 text-center">
              {navLinks.map((link, idx) => (
                <motion.a 
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-5xl font-sans font-black text-white hover:text-brand-accent transition-colors uppercase italic tracking-tighter"
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
            <motion.button 
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              onClick={() => setIsMenuOpen(false)}
              className="mt-20 w-20 h-20 rounded-full border-2 border-brand-accent/20 flex items-center justify-center text-brand-accent bg-brand-accent/5 hover:bg-brand-accent hover:text-brand-bg transition-all"
            >
              <X className="w-10 h-10" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative pt-32 pb-20 md:pt-48 md:pb-40 overflow-hidden z-10">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="z-10"
          >
            <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-brand-accent/5 border border-brand-accent/20 rounded-full mb-10">
              <span className="w-2 h-2 bg-brand-accent rounded-full animate-pulse shadow-[0_0_8px_rgba(255,215,0,0.8)]" />
              <span className="text-[9px] sm:text-[11px] uppercase font-black tracking-[0.2em] text-brand-accent">Servicio Profesional en Barcelona</span>
            </div>
            <h1 className="text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-sans font-black leading-[0.85] mb-10 text-white uppercase italic tracking-tighter">
              Energía <br />
              <span className="text-brand-accent drop-shadow-[0_0_15px_rgba(255,215,0,0.2)]">Premium.</span>
            </h1>
            <p className="text-lg sm:text-2xl text-brand-muted mb-12 max-w-xl leading-relaxed font-semibold opacity-80">
              Instalaciones vanguardistas y mantenimiento técnico de precisión para los hogares más exigentes.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-6">
              <a 
                href="#contact"
                className="bg-brand-accent hover:bg-white text-brand-bg px-12 py-6 rounded-2xl font-black uppercase tracking-[0.2em] flex items-center justify-center gap-4 group transition-all shadow-2xl shadow-brand-accent/10 text-sm md:text-base relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <span className="relative z-10">Solicitar cita</span>
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-2 relative z-10" />
              </a>
              <a 
                href="#services"
                className="bg-brand-card hover:bg-brand-accent/10 border border-brand-border px-12 py-6 rounded-2xl font-black uppercase tracking-[0.2em] transition-all text-white text-center text-sm md:text-base"
              >
                Servicios
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative px-4 sm:px-0"
          >
            <div className="aspect-[4/5] rounded-[30px] md:rounded-[40px] overflow-hidden minimal-card p-0 relative border-brand-accent/20">
              <img 
                src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=1000" 
                alt="Professional Electrician" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-8 sm:left-8 sm:right-8 bg-brand-card/80 backdrop-blur-md border border-brand-accent/20 p-6 sm:p-8 rounded-2xl sm:rounded-3xl">
                <div className="flex justify-between items-center sm:gap-4">
                  <div>
                    <div className="status-badge mb-2 inline-block">Técnico Especialista</div>
                    <p className="font-sans font-black text-xl sm:text-2xl text-white uppercase tracking-tighter italic">Adam Benaantar</p>
                  </div>
                  <div className="w-10 h-10 sm:w-14 sm:h-14 bg-brand-accent rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0">
                    <ShieldCheck className="text-brand-bg w-6 h-6 sm:w-8 sm:h-8" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Me Section */}
      <section className="py-20 md:py-24 bg-brand-card/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            <div className="p-8 md:p-10 border border-brand-border rounded-3xl hover:border-brand-accent/30 transition-all group">
              <div className="text-brand-accent mb-6 group-hover:scale-110 transition-transform"><Zap className="w-10 h-10" /></div>
              <h4 className="text-xl font-bold mb-4 uppercase tracking-tight">Velocidad</h4>
              <p className="text-brand-muted leading-relaxed">Intervenciones rápidas y eficientes para resolver cualquier avería en tiempo record.</p>
            </div>
            <div className="p-8 md:p-10 border border-brand-border rounded-3xl hover:border-brand-accent/30 transition-all group">
              <div className="text-brand-accent mb-6 group-hover:scale-110 transition-transform"><Cpu className="w-10 h-10" /></div>
              <h4 className="text-xl font-bold mb-4 uppercase tracking-tight">Tecnología</h4>
              <p className="text-brand-muted leading-relaxed">Uso de componentes de última generación y soluciones de ahorro inteligente.</p>
            </div>
            <div className="p-8 md:p-10 border border-brand-border rounded-3xl hover:border-brand-accent/30 transition-all group sm:col-span-2 md:col-span-1">
              <div className="text-brand-accent mb-6 group-hover:scale-110 transition-transform"><ShieldCheck className="w-10 h-10" /></div>
              <h4 className="text-xl font-bold mb-4 uppercase tracking-tight">Garantía</h4>
              <p className="text-brand-muted leading-relaxed">Todos mis trabajos están certificados y cumplen estrictamente con la normativa.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 md:py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-20 gap-8">
            <div className="max-w-2xl">
              <p className="section-label mb-6">Expertise</p>
              <h2 className="text-4xl sm:text-5xl md:text-7xl font-sans font-black leading-tight text-white uppercase italic tracking-tighter">
                Servicios de <br /> <span className="text-brand-accent">Alta Tensión.</span>
              </h2>
            </div>
            <p className="text-brand-muted max-w-sm text-lg font-medium">
              Soluciones integrales para optimizar el rendimiento y la seguridad eléctrica de tu propiedad.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {services.map((service, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="minimal-card group bg-brand-bg border-brand-border"
              >
                <div className="w-14 h-14 md:w-16 md:h-16 bg-brand-accent/10 border border-brand-accent/20 rounded-2xl flex items-center justify-center mb-8 text-brand-accent group-hover:bg-brand-accent group-hover:text-brand-bg transition-all">
                  {service.icon}
                </div>
                <h3 className="text-xl md:text-2xl font-black mb-4 text-white uppercase tracking-tight">{service.title}</h3>
                <p className="text-brand-muted mb-8 leading-relaxed font-medium">
                  {service.desc}
                </p>
                <ul className="space-y-3">
                  {service.details.map((detail, dIdx) => (
                    <li key={dIdx} className="flex items-center gap-3 text-[10px] sm:text-xs text-brand-accent font-bold uppercase tracking-widest">
                      <div className="w-2 h-2 bg-brand-accent rounded-full shrink-0" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 md:py-24 bg-brand-card/50 border-y border-brand-border">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 md:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:pr-10"
          >
            <div className="relative">
              <div className="aspect-[4/5] rounded-[30px] md:rounded-[40px] overflow-hidden border-2 border-brand-border">
                <img 
                  src="https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?auto=format&fit=crop&q=80&w=1000" 
                  alt="Modern Electrical Work" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-4 sm:-bottom-10 sm:-right-10 bg-brand-accent text-brand-bg p-8 sm:p-12 rounded-[24px] sm:rounded-[32px] shadow-[0_20px_50px_rgba(255,215,0,0.3)] border-4 sm:border-8 border-brand-bg">
                <p className="text-4xl sm:text-6xl font-black italic tracking-tighter leading-none">100%</p>
                <p className="text-[8px] sm:text-[10px] uppercase font-black tracking-[0.4em] opacity-80 mt-2">Seguridad</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="pt-12 md:pt-0"
          >
            <p className="section-label mb-8">El Profesional</p>
            <h2 className="text-4xl sm:text-5xl font-sans font-black mb-10 leading-none text-white uppercase italic tracking-tighter">
              Compromiso <br />
              <span className="text-brand-accent">Innegociable.</span>
            </h2>
            <div className="space-y-6 md:space-y-8 text-brand-muted leading-relaxed text-lg md:text-xl font-medium">
              <p>
                Como electricista autónomo especializado, mi enfoque se centra en la precisión técnica y la total satisfacción del cliente.
              </p>
              <p>
                Cada proyecto es una oportunidad para demostrar que la electricidad moderna puede ser eficiente, segura y totalmente automatizada.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8">
                <div className="flex gap-4 items-start">
                  <div className="mt-1 p-3 bg-brand-accent/10 rounded-2xl text-brand-accent border border-brand-accent/20">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-white uppercase mb-1 tracking-widest">Certificado</h4>
                    <p className="text-xs font-bold opacity-60">Garantía total según ley.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="mt-1 p-3 bg-brand-accent/10 rounded-2xl text-brand-accent border border-brand-accent/20">
                    <Smartphone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-white uppercase mb-1 tracking-widest">Domótica</h4>
                    <p className="text-xs font-bold opacity-60">Control total del hogar.</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-brand-card border border-brand-border rounded-[32px] md:rounded-[48px] p-8 sm:p-12 md:p-24 flex flex-col md:flex-row gap-16 md:gap-20 items-center shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)]">
            <div className="flex-1 w-full text-center md:text-left">
              <div className="status-badge mb-8 inline-block animate-pulse">Contactar Ahora</div>
              <h2 className="text-4xl sm:text-5xl md:text-7xl font-sans font-black text-white mb-10 leading-none uppercase italic tracking-tighter">
                ¿Listo para <br /> <span className="text-brand-accent">conectar?</span>
              </h2>
              <div className="space-y-10">
                <div className="flex flex-col sm:flex-row items-center gap-6 md:gap-8">
                  <div className="w-14 h-14 md:w-16 md:h-16 bg-brand-accent rounded-[20px] md:rounded-3xl flex items-center justify-center text-brand-bg shadow-xl shadow-brand-accent/20">
                    <Phone className="w-6 h-6 md:w-8 md:h-8" />
                  </div>
                  <div>
                    <p className="section-label mb-1">Directo</p>
                    <p className="text-2xl sm:text-3xl font-black text-white mt-1 uppercase tracking-tighter">+34 000 000 000</p>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row items-center gap-6 md:gap-8">
                  <div className="w-14 h-14 md:w-16 md:h-16 bg-brand-accent/10 border border-brand-accent/30 rounded-[20px] md:rounded-3xl flex items-center justify-center text-brand-accent">
                    <Mail className="w-6 h-6 md:w-8 md:h-8" />
                  </div>
                  <div>
                    <p className="section-label mb-1">Email</p>
                    <p className="text-xl sm:text-2xl font-black text-white mt-1 lowercase tracking-tight">electr.adam@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full md:w-[480px]">
              <div className="bg-brand-bg/50 backdrop-blur-xl p-8 md:p-12 rounded-[24px] md:rounded-[32px] border border-brand-border">
                <form className="space-y-6">
                  <div>
                    <label className="section-label mb-3 block">Identidad</label>
                    <input type="text" placeholder="Tu nombre" className="w-full bg-brand-card/50 border border-brand-border rounded-xl md:rounded-2xl px-5 md:px-6 py-4 focus:border-brand-accent transition-all outline-none text-white font-bold" />
                  </div>
                  <div>
                    <label className="section-label mb-3 block">Email Corporal</label>
                    <input type="email" placeholder="tu@email.com" className="w-full bg-brand-card/50 border border-brand-border rounded-xl md:rounded-2xl px-5 md:px-6 py-4 focus:border-brand-accent transition-all outline-none text-white font-bold" />
                  </div>
                  <div>
                    <label className="section-label mb-3 block">Detalles</label>
                    <textarea placeholder="Describe lo que necesitas..." className="w-full bg-brand-card/50 border border-brand-border rounded-xl md:rounded-2xl px-5 md:px-6 py-4 focus:border-brand-accent transition-all outline-none text-white font-bold h-32 md:h-36" />
                  </div>
                  <button className="w-full bg-brand-accent hover:bg-brand-accent-dark text-brand-bg py-5 rounded-xl md:rounded-2xl font-black uppercase tracking-[0.2em] transition-all shadow-xl shadow-brand-accent/10 active:scale-95 text-sm">
                    Solicitar Presupuesto
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 md:py-16 border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8 md:gap-12 text-center md:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-accent rounded-lg flex items-center justify-center">
              <Bolt className="text-brand-bg w-6 h-6" />
            </div>
            <div>
              <p className="font-sans font-black text-lg text-white italic leading-none">ADAM BENAANTAR</p>
              <p className="text-[10px] uppercase font-bold text-brand-accent tracking-widest mt-1">Especialista Eléctrico</p>
            </div>
          </div>
          
          <div className="flex gap-12 text-[11px] text-brand-muted font-black uppercase tracking-[0.3em]">
            <span className="hover:text-brand-accent transition-colors cursor-default">Barcelona, ES</span>
            <span className="hover:text-brand-accent transition-colors cursor-default">Autónomo</span>
          </div>

          <p className="text-[10px] text-brand-muted font-bold uppercase tracking-widest opacity-40">
            &copy; {new Date().getFullYear()} Generado para Adam Benaantar
          </p>
        </div>
      </footer>
    </div>
  );
}
