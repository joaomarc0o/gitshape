import React, { useEffect, useRef, useState } from 'react';
import { 
  Dumbbell, 
  Users, 
  Trophy, 
  ShieldCheck, 
  MapPin, 
  ArrowRight,
  ChevronRight,
  Star, 
  Activity,
  Zap,
  CheckCircle2,
  TrendingUp,
  Heart,
  Briefcase,
  Globe,
  BarChart3,
  Smartphone,
  FileText,
  Calendar,
  Gift,
  Search,
  MessageSquare,
  AlertCircle,
  Menu,
  X,
  Play,
  Quote
} from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// --- Utilities ---
const WHATSAPP_LINK = "https://wa.me/5566992124228?text=Olá! Vim pelo site e gostaria de saber mais sobre o Shape Gym Pass.";
// Nova imagem de fundo fornecida pelo usuário
const GYM_BG_IMAGE = "https://drive.google.com/drive-viewer/AKGpihZFGClTCvy2y2AiYqfofId86tA-Sz4_VxD0ieHplcn_AsGfqNBvSuA1nHVjckaug9gcdnZ3Mp3RhrL04uYraocfQ2piFwXiXTs=s1600-rw-v1";

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
};

// --- Helper Components ---

const GlobalBackground = () => (
  <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
    <img 
      src={GYM_BG_IMAGE} 
      className="w-full h-full object-cover opacity-40 grayscale-[0.2]"
      alt="Shape Gym Background"
      onError={(e) => {
        // Fallback caso o link do drive-viewer tenha problemas de acesso direto
        console.error("Erro ao carregar imagem do drive-viewer");
      }}
    />
    <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#050505]/70 to-[#050505]"></div>
    <div className="absolute inset-0 bg-black/30"></div>
  </div>
);

// --- Sections ---

const TestimonialsSection = () => {
  const [selectedTestimonial, setSelectedTestimonial] = useState<number | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const testimonials = [
    {
      id: 1,
      name: "Ricardo Mendes",
      role: "Diretor de RH - TechInova",
      videoUrl: "https://player.vimeo.com/external/371433846.sd.mp4?s=231da657a706da3612f00f01a88484968840c49b&profile_id=139&oauth2_token_id=57447761",
      quote: "Implementar o Shape Gym Pass foi a melhor decisão estratégica do ano. Vimos um aumento de 30% na disposição da equipe e uma redução real no absenteísmo.",
      fullText: "Desde que integramos o Shape Gym Pass, a cultura da TechInova mudou. Não é apenas uma academia, é um ecossistema de performance. Nossos colaboradores se sentem valorizados e a energia no escritório é outra."
    },
    {
      id: 2,
      name: "Juliana Costa",
      role: "CEO na Creative Hub",
      videoUrl: "https://player.vimeo.com/external/494252666.sd.mp4?s=740523098e6c79213164936d52f63f237834571c&profile_id=139&oauth2_token_id=57447761",
      quote: "Os vouchers de 15% OFF para nossos clientes viraram um diferencial de vendas absurdo. Agregamos valor ao nosso serviço cuidando do time.",
      fullText: "A Creative Hub sempre buscou benefícios inovadores. O Shape Gym Pass nos deu isso. O plano Black é o favorito dos nossos executivos pela flexibilidade e qualidade."
    },
    {
      id: 3,
      name: "Marcus Vinícius",
      role: "Gerente de Operações - LogisPonto",
      videoUrl: "https://player.vimeo.com/external/394747216.sd.mp4?s=d00922896c694ed2253018e69f33b118b871c53d&profile_id=139&oauth2_token_id=57447761",
      quote: "O teste de 3 meses foi crucial para provarmos a adesão interna. Hoje, 80% da nossa frota administrativa utiliza o benefício semanalmente.",
      fullText: "A logística exige muito foco e resistência. O treinamento na Shape ajudou nossa liderança a gerir melhor o estresse. Os planos anuais recorrentes facilitam demais a gestão financeira."
    }
  ];

  const openModal = (id: number) => {
    setSelectedTestimonial(id);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    gsap.to(modalRef.current, {
      opacity: 0,
      scale: 0.9,
      duration: 0.3,
      onComplete: () => {
        setSelectedTestimonial(null);
        document.body.style.overflow = 'auto';
      }
    });
  };

  useEffect(() => {
    if (selectedTestimonial !== null && modalRef.current) {
      gsap.fromTo(modalRef.current, 
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.5, ease: "power4.out" }
      );
    }
  }, [selectedTestimonial]);

  return (
    <section id="depoimentos" className="py-32 px-6 md:px-12 bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-24">
          <h2 className="font-display text-5xl md:text-7xl text-white mb-6 uppercase italic">Quem vive o <span className="text-yellow-500">Movimento</span></h2>
          <p className="text-white/40 font-medium text-lg uppercase tracking-widest font-black text-[10px]">Depoimentos reais de quem escalou o bem-estar corporativo</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div 
              key={t.id}
              onClick={() => openModal(t.id)}
              className="group cursor-pointer bg-white/5 backdrop-blur-md rounded-[2.5rem] overflow-hidden border border-white/5 transition-all duration-500 hover:scale-[1.05] hover:border-yellow-500/30 hover:shadow-[0_20px_50px_-20px_rgba(234,179,8,0.2)]"
            >
              <div className="relative h-64 overflow-hidden">
                <video 
                  autoPlay loop muted playsInline
                  className="w-full h-full object-cover grayscale opacity-40 group-hover:opacity-60 group-hover:grayscale-0 transition-all duration-700"
                >
                  <source src={t.videoUrl} type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0c] to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-2 bg-yellow-500/90 text-black px-3 py-1 rounded-full w-fit mb-3 scale-90 origin-left">
                    <Play size={12} fill="black" />
                    <span className="font-black text-[9px] uppercase tracking-widest">Ver História</span>
                  </div>
                  <h4 className="text-white font-display text-2xl uppercase italic leading-none">{t.name}</h4>
                  <p className="text-white/40 font-black text-[9px] uppercase tracking-widest mt-1">{t.role}</p>
                </div>
              </div>
              <div className="p-8">
                <Quote className="text-yellow-500/20 mb-4" size={32} />
                <p className="text-white/60 text-sm font-medium leading-relaxed italic">"{t.quote}"</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedTestimonial !== null && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
          <div className="absolute inset-0 bg-black/95 backdrop-blur-xl" onClick={closeModal}></div>
          <div ref={modalRef} className="relative bg-[#0c0c0c] border border-white/10 w-full max-w-5xl rounded-[3rem] overflow-hidden shadow-2xl">
            <button onClick={closeModal} className="absolute top-8 right-8 z-20 text-white/50 hover:text-white transition-colors bg-white/5 p-3 rounded-full">
              <X size={24} />
            </button>
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative h-[300px] lg:h-full min-h-[400px]">
                <video autoPlay loop muted playsInline className="w-full h-full object-cover">
                  <source src={testimonials.find(t => t.id === selectedTestimonial)?.videoUrl} type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0c0c0c] hidden lg:block"></div>
              </div>
              <div ref={contentRef} className="p-10 md:p-16 flex flex-col justify-center">
                <Quote className="text-yellow-500 mb-8" size={48} />
                <h3 className="font-display text-4xl text-white mb-2 uppercase italic">
                  {testimonials.find(t => t.id === selectedTestimonial)?.name}
                </h3>
                <p className="text-yellow-500 font-black text-xs uppercase tracking-[0.2em] mb-10">
                  {testimonials.find(t => t.id === selectedTestimonial)?.role}
                </p>
                <p className="text-white/70 text-lg leading-relaxed font-medium italic">
                  {testimonials.find(t => t.id === selectedTestimonial)?.fullText}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const navLinks = [
    { name: 'Sobre', href: '#sobre' },
    { name: 'Depoimentos', href: '#depoimentos' },
    { name: 'Valores', href: '#planos' },
    { name: 'Vouchers', href: '#vouchers' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMenuOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const offsetPosition = elementRect - bodyRect - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 bg-[#050505]/80 backdrop-blur-xl border-b border-white/5 px-6 md:px-12 py-4 flex justify-between items-center">
        <button onClick={scrollToTop} className="flex items-center gap-4 group transition-all hover:opacity-90">
          <svg viewBox="0 0 100 100" className="h-10 w-auto fill-yellow-500 drop-shadow-[0_0_8px_rgba(234,179,8,0.4)]">
            <path d="M30 44h40v12H30z M10 32c0-2 1.5-4 4-4h14c2.5 0 4 2 4 4v36c0 2-1.5 4-4 4H14c-2.5 0-4-2-4-4V32z M68 32c0-2 1.5-4 4-4h14c2.5 0 4 2 4 4v36c0 2-1.5 4-4 4H72c-2.5 0-4-2-4-4V32z" />
          </svg>
          <span className="text-xl font-bold tracking-tight text-white uppercase italic">
            Shape<span className="text-yellow-500">Gym</span> <span className="text-white/40 font-black ml-1">Pass</span>
          </span>
        </button>

        <nav className="hidden lg:flex items-center gap-8 text-[11px] font-black uppercase tracking-widest text-white/70">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} onClick={(e) => handleLinkClick(e, link.href)} className="hover:text-yellow-500 transition-colors relative group">
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="hidden sm:block bg-yellow-500 text-black px-6 py-2.5 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-yellow-400 transition-all shadow-lg shadow-yellow-500/20 active:scale-95">
            Falar com consultor →
          </a>
          <button onClick={toggleMenu} className="lg:hidden text-white p-2 hover:bg-white/5 rounded-lg transition-colors">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      <div className={`fixed inset-0 z-[40] bg-[#050505] transition-transform duration-500 ease-in-out lg:hidden ${isMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="flex flex-col items-center justify-center h-full gap-8 p-6">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} onClick={(e) => handleLinkClick(e, link.href)} className="text-2xl font-display text-white uppercase italic hover:text-yellow-500">
              {link.name}
            </a>
          ))}
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="mt-4 bg-yellow-500 text-black px-10 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-yellow-400 transition-all w-full max-w-xs text-center shadow-xl shadow-yellow-500/20">
            Falar com consultor →
          </a>
        </div>
      </div>
    </>
  );
};

const HeroContent = () => {
  const heroRef = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-content > *", { y: 40, opacity: 0, duration: 1, stagger: 0.2, ease: "power3.out" });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  const scrollToContact = () => {
    const element = document.getElementById('contato');
    if (element) { window.scrollTo({ top: element.offsetTop - 100, behavior: 'smooth' }); }
  };

  return (
    <section ref={heroRef} className="relative pt-32 pb-20 px-6 md:px-12 bg-transparent overflow-hidden min-h-[95vh] flex items-center">
      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="hero-content text-center">
          <div className="inline-flex items-center gap-2 bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 px-4 py-1.5 rounded-full mb-8 font-black text-[10px] uppercase tracking-[0.2em] backdrop-blur-md">
            <Zap size={14} /> Benefício de bem-estar para empresas
          </div>
          <h1 className="font-display text-5xl md:text-8xl text-white mb-8 max-w-6xl mx-auto uppercase italic tracking-[-0.015em] leading-[1.15] drop-shadow-2xl text-balance">
            Shape Gym Pass: o benefício que <span className="text-yellow-500">coloca seu time em movimento</span>
          </h1>
          <p className="text-white/80 text-lg md:text-xl max-w-4xl mx-auto mb-12 font-medium leading-relaxed text-balance">
            Ofereça planos anuais recorrentes com condições exclusivas para colaboradores, ações de ativação 1x por trimestre, e um programa de vouchers com 15% OFF para seus clientes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button onClick={scrollToContact} className="bg-yellow-500 text-black px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-yellow-400 transition-all shadow-2xl shadow-yellow-500/30 active:scale-95 flex items-center gap-2">
              Solicitar proposta do Shape Gym Pass →
            </button>
          </div>
          <div className="mt-16 flex flex-wrap justify-center gap-8 text-white/40 font-black text-[10px] uppercase tracking-[0.2em] backdrop-blur-sm bg-black/10 py-4 px-8 rounded-full border border-white/5 w-fit mx-auto">
            <div className="flex items-center gap-2"><CheckCircle2 size={18} className="text-yellow-500" /> Planos anuais recorrentes</div>
            <div className="flex items-center gap-2"><CheckCircle2 size={18} className="text-yellow-500" /> Ativações trimestrais</div>
            <div className="flex items-center gap-2"><CheckCircle2 size={18} className="text-yellow-500" /> Suporte e materiais prontos</div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ChallengeSection = () => (
  <section className="py-32 px-6 md:px-12 bg-[#050505]/60 backdrop-blur-sm relative border-y border-white/5">
    <div className="max-w-7xl mx-auto relative z-10">
      <div className="text-center mb-24">
        <h2 className="font-display text-4xl md:text-6xl text-white mb-6 uppercase italic">O desafio atual <span className="text-yellow-500">das empresas</span></h2>
        <p className="text-white/40 max-w-3xl mx-auto text-lg font-medium">O mercado mudou. As pessoas valorizam empresas que cuidam de bem-estar, energia e qualidade de vida.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { title: "Retenção e atração", label: "87% dos profissionais consideram os benefícios corporativos decisivos na escolha de uma empresa.", icon: <Users /> },
          { title: "Saúde e disposição", label: "Empresas com bons programas de benefícios conseguem reduzir o turnover em até 50%.", icon: <Activity /> },
          { title: "Engajamento real", label: "O custo médio de reposição de um funcionário pode chegar a até 2x o seu salário anual.", icon: <Zap /> }
        ].map((item, i) => (
          <div key={i} className="p-12 rounded-[2.5rem] bg-black/40 backdrop-blur-md border border-white/5 hover:border-yellow-500/30 transition-all group">
            <div className="bg-yellow-500/10 text-yellow-500 w-16 h-16 rounded-2xl flex items-center justify-center mb-10 group-hover:bg-yellow-500 group-hover:text-black transition-all">
              {React.cloneElement(item.icon as React.ReactElement<{ size?: number }>, { size: 32 })}
            </div>
            <h4 className="text-2xl font-display text-white mb-6 italic uppercase">{item.title}</h4>
            <p className="text-white/40 font-bold leading-relaxed uppercase text-xs tracking-[0.1em]">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const WhatIsSection = () => (
  <section id="sobre" className="py-32 px-6 md:px-12 bg-transparent relative overflow-hidden">
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
      <div>
        <div className="inline-block bg-yellow-500/10 text-yellow-500 px-4 py-1 rounded-full text-[10px] font-black uppercase mb-8 tracking-widest border border-yellow-500/20">Shape Gym Pass</div>
        <h2 className="font-display text-5xl md:text-7xl text-white mb-10 leading-none uppercase italic drop-shadow-lg">O que é o <br /><span className="text-yellow-500">Shape Gym Pass?</span></h2>
        <p className="text-white/60 text-lg mb-12 leading-relaxed font-medium">O <strong>Shape Gym Pass</strong> é a solução da Shape para empresas oferecerem condições especiais em planos anuais recorrentes para colaboradores.</p>
        <div className="space-y-6">
          <div className="flex gap-4 p-5 bg-white/5 backdrop-blur-md rounded-2xl border border-white/5 hover:border-yellow-500/30 transition-all group">
            <CheckCircle2 className="text-yellow-500 shrink-0 group-hover:scale-110" size={20} />
            <p className="text-white/70 text-xs font-black uppercase tracking-widest">Condições especiais para colaboradores e empresa</p>
          </div>
          <div className="flex gap-4 p-5 bg-white/5 backdrop-blur-md rounded-2xl border border-white/5 hover:border-yellow-500/30 transition-all group">
            <CheckCircle2 className="text-yellow-500 shrink-0 group-hover:scale-110" size={20} />
            <p className="text-white/70 text-xs font-black uppercase tracking-widest">Degustações trimestrais de apresentação</p>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-8">
            <div className="bg-white/5 backdrop-blur-md p-6 rounded-xl border border-white/5 text-center hover:border-yellow-500/40 transition-all group">
              <FileText className="mx-auto text-yellow-500 mb-2" size={24} />
              <p className="text-white/40 text-[9px] font-black uppercase tracking-widest">Folha de Apresentação</p>
            </div>
            <div className="bg-white/5 backdrop-blur-md p-6 rounded-xl border border-white/5 text-center hover:border-yellow-500/40 transition-all group">
              <ShieldCheck className="mx-auto text-yellow-500 mb-2" size={24} />
              <p className="text-white/40 text-[9px] font-black uppercase tracking-widest">Termo da Parceria</p>
            </div>
          </div>
        </div>
      </div>
      <div className="relative group">
        <div className="absolute inset-0 bg-yellow-500 rounded-[3rem] blur-[100px] opacity-10"></div>
        <div className="bg-black/60 backdrop-blur-xl p-12 rounded-[4rem] border border-white/10 relative z-10 flex flex-col items-center justify-center min-h-[500px] hover:scale-[1.01] transition-all duration-500">
          <Dumbbell size={100} className="text-yellow-500 mb-10 opacity-20" />
          <h4 className="text-white font-display text-4xl text-center uppercase mb-8 italic">Experiência <br /> <span className="text-yellow-500">Premium</span></h4>
          <p className="text-center text-white/40 font-bold uppercase tracking-widest text-xs max-w-sm">Unidades Centro, Aeroporto e Studio com acompanhamento premium e infraestrutura de ponta.</p>
        </div>
      </div>
    </div>
  </section>
);

const PricingSection = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contato');
    if (element) { window.scrollTo({ top: element.offsetTop - 100, behavior: 'smooth' }); }
  };

  return (
    <section id="planos" className="py-32 px-6 md:px-12 bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-24">
          <h2 className="font-display text-5xl md:text-7xl text-white mb-6 uppercase">Valores <span className="text-yellow-500 italic">Pré-Venda</span></h2>
          <p className="text-white/40 font-medium text-lg uppercase tracking-widest font-black text-[10px]">Shape Gym Pass — Planos anuais recorrentes</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {[
            { name: "Centro", price: "139" },
            { name: "Aero", price: "179" },
            { name: "Studio", price: "179" },
            { name: "Black", price: "229", popular: true }
          ].map((plan, i) => (
            <div key={i} className={`pricing-card p-10 rounded-[3rem] border backdrop-blur-xl ${plan.popular ? 'plan-card-popular scale-105 z-10' : 'border-white/10 bg-black/40'} flex flex-col transition-transform hover:scale-[1.08]`}>
              {plan.popular && <div className="plan-badge shadow-xl shadow-yellow-500/30">Mais Requisitado</div>}
              <div className="mb-12 text-center">
                 <h4 className={`text-xl font-display uppercase italic mb-8 ${plan.popular ? 'text-yellow-500' : 'text-white'}`}>{plan.name}</h4>
                 <div className="flex items-baseline justify-center gap-1">
                   <span className="text-xl font-black text-white/20">R$</span>
                   <span className="text-6xl font-display text-white italic">{plan.price}</span>
                   <span className="text-white/20 font-black text-[10px] uppercase">/mês</span>
                 </div>
                 <p className="text-white/10 text-[9px] font-black uppercase mt-2">Cobrança anual recorrente</p>
              </div>
              <button onClick={scrollToContact} className={`w-full py-5 rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] transition-all shadow-lg ${plan.popular ? 'bg-yellow-500 text-black hover:bg-yellow-400' : 'bg-white/10 text-white hover:bg-white/20'}`}>
                Solicitar Proposta
              </button>
            </div>
          ))}
        </div>
        <div className="bg-red-500/10 p-6 rounded-2xl border border-red-500/20 text-center backdrop-blur-md max-w-3xl mx-auto">
          <p className="text-red-500 font-black text-[10px] uppercase tracking-[0.4em]">Cancelamento: multa de 50% conforme diretriz comercial.</p>
        </div>
      </div>
    </section>
  );
};

const VoucherSection = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contato');
    if (element) { window.scrollTo({ top: element.offsetTop - 100, behavior: 'smooth' }); }
  };

  return (
    <section id="vouchers" className="py-32 px-6 md:px-12 bg-black/60 backdrop-blur-xl relative overflow-hidden border-y border-white/5">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1">
            <div className="bg-yellow-500 p-12 rounded-[3rem] text-black shadow-2xl shadow-yellow-500/20 transform hover:-rotate-1 transition-transform">
              <Gift size={64} className="mb-8 opacity-90" />
              <h3 className="font-display text-4xl uppercase italic mb-6">Vouchers Shape Gym Pass</h3>
              <h4 className="text-7xl font-display mb-8">15% <span className="text-2xl italic">OFF</span></h4>
              <p className="font-black uppercase tracking-widest text-sm mb-10 max-w-xs">Vouchers para entrega direta aos seus clientes no ato da venda. Agregue valor imediato.</p>
              <button onClick={scrollToContact} className="w-full bg-black text-white py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-neutral-900 transition-all shadow-xl active:scale-95">
                Ativar convênio de vouchers
              </button>
            </div>
          </div>
          <div className="order-1 lg:order-2 text-center lg:text-left">
            <h2 className="font-display text-5xl md:text-7xl text-white mb-10 uppercase italic drop-shadow-2xl">Benefícios <br /><span className="text-yellow-500">Cruzados</span></h2>
            <p className="text-white/60 text-lg mb-12 leading-relaxed font-medium">Ecossistema de vantagens reais que gera reciprocidade entre sua marca e nossos alunos.</p>
            <div className="flex flex-col gap-6 items-center lg:items-start">
              <div className="flex items-center gap-4 text-white/40 font-black text-xs uppercase tracking-widest">
                <Star className="text-yellow-500" fill="#eab308" /> Vantagem competitiva para seu comercial
              </div>
              <div className="flex items-center gap-4 text-white/40 font-black text-xs uppercase tracking-widest">
                <Star className="text-yellow-500" fill="#eab308" /> Retenção de clientes com benefícios reais
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const AdvantagesSection = () => (
  <section className="py-32 px-6 md:px-12 bg-transparent relative overflow-hidden">
    <div className="max-w-7xl mx-auto relative z-10">
      <div className="text-center mb-24">
        <h2 className="font-display text-5xl md:text-7xl text-white mb-6 uppercase">Vantagens <span className="text-yellow-500 italic">do Programa</span></h2>
        <p className="text-white/40 font-medium text-lg uppercase tracking-widest font-black text-[10px]">Por que ativar o Shape Gym Pass hoje</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {[
          { title: "Ativações trimestrais", desc: "Degustação presencial para manter adesão e motivação.", icon: <Calendar /> },
          { title: "Valores exclusivos", desc: "Condições diferenciadas que só o programa corporativo oferece.", icon: <Zap /> },
          { title: "Vouchers 15% OFF", desc: "Benefício tangível para atrair e encantar seus clientes.", icon: <Gift /> },
          { title: "Materiais oficiais", desc: "Apresentação e Termos prontos para o seu time de RH.", icon: <FileText /> },
          { title: "Teste de 3 meses", desc: "Validação sem risco da adesão interna dos seus times.", icon: <Smartphone /> },
          { title: "Regras claras", desc: "Operação estruturada com suporte dedicado Shape.", icon: <ShieldCheck /> }
        ].map((adv, i) => (
          <div key={i} className="flex gap-6 group backdrop-blur-md bg-white/5 p-8 rounded-[2rem] border border-white/5 hover:border-yellow-500/20 transition-all hover:-translate-y-2">
            <div className="bg-white/5 text-yellow-500 w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-yellow-500 group-hover:text-black transition-all">
              {React.cloneElement(adv.icon as React.ReactElement<{ size?: number }>, { size: 28 })}
            </div>
            <div>
              <h4 className="text-white font-black uppercase tracking-widest text-sm mb-3 group-hover:text-yellow-500">{adv.title}</h4>
              <p className="text-white/40 text-[10px] font-bold uppercase tracking-wider">{adv.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-[#050505]/90 backdrop-blur-xl text-white py-24 px-6 md:px-12 border-t border-white/10 relative z-10">
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20 text-center md:text-left">
        <div className="md:col-span-2">
           <button onClick={scrollToTop} className="flex items-center justify-center md:justify-start gap-4 mb-10 group">
            <svg viewBox="0 0 100 100" className="h-11 w-auto fill-yellow-500">
              <path d="M30 44h40v12H30z M10 32c0-2 1.5-4 4-4h14c2.5 0 4 2 4 4v36c0 2-1.5 4-4 4H14c-2.5 0-4-2-4-4V32z M68 32c0-2 1.5-4 4-4h14c2.5 0 4 2 4 4v36c0 2-1.5 4-4 4H72c-2.5 0-4-2-4-4V32z" />
            </svg>
            <span className="text-3xl font-black uppercase italic">Shape<span className="text-yellow-500">Gym</span> <span className="text-white/20 ml-1">Pass</span></span>
          </button>
          <p className="text-white/30 max-w-sm mx-auto md:mx-0 font-bold uppercase text-[10px] tracking-[0.2em]">Referência em alta performance corporativa e bem-estar estratégico.</p>
        </div>
        <div>
          <h5 className="font-black mb-8 text-[10px] uppercase text-yellow-500">Documentos</h5>
          <ul className="space-y-5 text-white/40 text-[10px] font-black uppercase">
            <li className="hover:text-white transition-colors cursor-pointer">Folha de Apresentação</li>
            <li className="hover:text-white transition-colors cursor-pointer">Termo Shape Gym Pass</li>
          </ul>
        </div>
        <div>
          <h5 className="font-black mb-8 text-[10px] uppercase text-yellow-500">Operação</h5>
          <ul className="space-y-5 text-white/40 text-[10px] font-black uppercase">
            <li className="hover:text-white transition-colors cursor-pointer">Gestão de Vouchers</li>
            <li className="hover:text-white transition-colors cursor-pointer">Suporte Dedicado</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 pt-12 text-center md:text-left">
        <p className="text-white/20 text-[10px] font-black uppercase">© 2026 Shape Gym Pass. Performance sem limites.</p>
      </div>
    </div>
  </footer>
);

export default function App() {
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mainRef.current) return;
    const ctx = gsap.context(() => {
      // Revelação geral das seções
      gsap.utils.toArray<HTMLElement>('.section-reveal').forEach((el) => {
        gsap.to(el, {
          scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none reverse" },
          y: 0, opacity: 1, duration: 1.2, ease: "power4.out"
        });
      });
      // Escalonamento dos cards de preços
      const pricingCards = gsap.utils.toArray<HTMLElement>('.pricing-card');
      if (pricingCards.length > 0) {
        gsap.from(pricingCards, {
          scrollTrigger: { trigger: "#planos", start: "top 75%", toggleActions: "play none none reverse" },
          y: 60, opacity: 0, duration: 1, stagger: 0.15, ease: "power3.out"
        });
      }
    }, mainRef.current);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={mainRef} className="min-h-screen selection:bg-yellow-500 selection:text-black bg-[#050505] relative overflow-x-hidden">
      <GlobalBackground />
      <div className="relative z-10">
        <Header />
        <HeroContent />
        <div className="section-reveal"><ChallengeSection /></div>
        <div className="section-reveal" id="sobre"><WhatIsSection /></div>
        <div className="section-reveal" id="planos"><PricingSection /></div>
        <div className="section-reveal" id="depoimentos"><TestimonialsSection /></div>
        <div className="section-reveal" id="vouchers"><VoucherSection /></div>
        <div className="section-reveal"><AdvantagesSection /></div>
        
        <section id="contato" className="py-32 px-6 md:px-12 bg-yellow-500 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-black/5 rounded-full blur-3xl"></div>
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <h2 className="font-display text-5xl md:text-7xl text-black mb-10 leading-none uppercase italic">Ative o Shape Gym Pass <br /> <span className="text-black/60">na sua empresa</span></h2>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="inline-block bg-black text-white px-16 py-6 rounded-2xl font-black text-sm uppercase tracking-[0.3em] hover:bg-neutral-900 transition-all shadow-2xl active:scale-95">
              Solicitar proposta agora →
            </a>
            <p className="mt-8 text-black/50 font-black text-[10px] uppercase tracking-[0.4em]">Resposta em menos de 5 minutos</p>
          </div>
        </section>
        <Footer />
      </div>
    </div>
  );
}
