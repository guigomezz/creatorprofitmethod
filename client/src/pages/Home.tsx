import { Button } from "@/components/ui/button";
import { ChevronDown, Target, DollarSign, TrendingUp, Wallet, ArrowRight, Sparkles, Globe, Zap, Star, CheckCircle2, Award, Euro, X, ZoomIn } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { BarChart, Bar, AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import mentorImage from "@assets/DM_20251125175116_001_1764105508679.jpg";
import heroImage from "@assets/DM_20251125175054_001_1764107585804.jpg";
import logoImage from "@assets/ChatGPT Image 25 de nov. de 2025, 19_28_35_1764109755860.png";
import lifestyleImage from "@assets/DM_20251125175113_001_1764110161596.jpg";
import profilesImage from "@assets/DM_20251125175142_001_1764111368795.jpg";
import porqueBackgroundImage from "@assets/DM_20251125175126_001_1764113845869.jpg";
import resultImage1 from "@assets/WhatsApp Image 2025-11-25 at 19.24.32_1764117946723.jpeg";
import resultImage2 from "@assets/WhatsApp Image 2025-11-25 at 20.25.25 (1)_1764117946723.jpeg";
import resultImage3 from "@assets/WhatsApp Image 2025-11-25 at 20.25.25_1764117946723.jpeg";
import resultImage4 from "@assets/WhatsApp Image 2025-11-25 at 20.25.26 (1)_1764117946723.jpeg";
import resultImage5 from "@assets/WhatsApp Image 2025-11-25 at 20.25.26 (2)_1764117946723.jpeg";
import resultImage6 from "@assets/WhatsApp Image 2025-11-25 at 20.25.26_1764117946723.jpeg";


const APPLY_URL = "/aplicar";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: "easeOut" }
};

const fadeInScale = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.4, ease: "easeOut" }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05
    }
  }
};

export default function Home() {
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string } | null>(null);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Close lightbox on ESC key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedImage) {
        setSelectedImage(null);
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage]);

  // Profile items data
  const profileItems = [
    { icon: Target, text: "Não teve resultado em outras áreas do digital e quer um novo caminho validado", label: "Iniciante" },
    { icon: TrendingUp, text: "Já tem resultado mas quer ampliar seu faturamento com um plano claro", label: "Crescimento" },
    { icon: DollarSign, text: "Tem empresa física e quer abrir uma nova frente no digital", label: "Empresário" },
    { icon: Wallet, text: "Está na faculdade ou CLT e quer usar a internet pra mudar de vida", label: "Transição" }
  ];

  // Results chart data - Faturamento por mês
  const revenueData = [
    { month: "Jan", value: 23000 },
    { month: "Fev", value: 36800 },
    { month: "Mar", value: 58000 },
    { month: "Abr", value: 100800 },
    { month: "Mai", value: 121900 },
    { month: "Jun", value: 168000 },
  ];

  // Daily sales data
  const dailySalesData = [
    { hour: "8h", value: 2400 },
    { hour: "10h", value: 5600 },
    { hour: "12h", value: 8900 },
    { hour: "14h", value: 7200 },
    { hour: "16h", value: 9800 },
    { hour: "18h", value: 12400 },
    { hour: "20h", value: 19900 },
    { hour: "22h", value: 15600 },
  ];

  // Benefits data
  const benefitItems = [
    {
      num: "01",
      title: "Ganhar em moeda forte",
      desc: "Enquanto o real desvaloriza, o dólar possui efeito contrário. Imagine o poder de compra recebendo em dólar e morando no Brasil?",
      highlight: "4 vendas de US$27/dia = R$18.720/mês",
      icon: DollarSign
    },
    {
      num: "02",
      title: "Alto poder de compra",
      desc: "Segundo o FMI, os Estados Unidos está entre os países com maior poder de compra do mundo.",
      highlight: "Mercado de US$1 trilhão segundo a Forbes",
      icon: TrendingUp
    },
    {
      num: "03",
      title: "Mercado escalável",
      desc: "Os Estados Unidos lideram o ranking mundial com cerca de 14,5 milhões de influenciadores.",
      highlight: "Renda altamente escalável e estável",
      icon: Globe
    },
    {
      num: "04",
      title: "Baixo investimento",
      desc: "Você não precisa gastar altos valores com anúncios ou ter um caixa muito grande pra começar.",
      highlight: "Risco de prejuízo praticamente inexistente",
      icon: Wallet
    }
  ];

  return (
    <div className="min-h-screen text-foreground overflow-x-hidden">
      {/* Animated Background Particles - Simplified for Performance */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-amber-500/5 rounded-full blur-[100px]" />
      </div>

      {/* Header - Premium Glass Effect */}
      <header className="fixed top-0 left-0 right-0 z-50">
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background/40 backdrop-blur-2xl" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex items-center justify-between gap-4 h-18 md:h-20">
            <motion.div 
              className="flex items-center gap-3" 
              data-testid="header-logo"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <img 
                src={logoImage} 
                alt="Creator Profit Method" 
                className="h-9 md:h-11 w-auto"
              />
            </motion.div>
            <motion.a 
              href={APPLY_URL} 
              data-testid="button-header-cta"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Button 
                variant="default" 
                className="font-bold gap-2 shadow-lg shadow-primary/40 px-5 md:px-6 text-sm"
              >
                <span className="hidden sm:inline">APLICAR AGORA</span>
                <span className="sm:hidden">APLICAR</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </motion.a>
          </div>
        </div>
      </header>

      {/* Hero Section - Full Screen with Image */}
      <section id="hero" className="min-h-screen relative overflow-hidden">
        {/* Hero Background Image */}
        <div className="absolute inset-0" aria-hidden="true">
          <motion.img
            src={heroImage}
            alt=""
            className="w-full h-full object-cover object-center"
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          />
          {/* Premium Multi-layer Gradient Overlays - Lighter to show face */}
          <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-transparent to-background/50" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/30 via-transparent to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
          
          {/* Elegant Decorative Elements */}
          <div className="absolute top-1/4 left-10 w-px h-32 bg-gradient-to-b from-transparent via-primary/40 to-transparent hidden lg:block" />
          <div className="absolute top-1/3 right-10 w-px h-40 bg-gradient-to-b from-transparent via-primary/30 to-transparent hidden lg:block" />
          
          {/* Animated Decorative Lines */}
          <svg className="absolute inset-0 w-full h-full opacity-20" aria-hidden="true">
            <defs>
              <linearGradient id="lineGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="hsl(42, 75%, 55%)" stopOpacity="0" />
                <stop offset="30%" stopColor="hsl(42, 75%, 55%)" stopOpacity="0.5" />
                <stop offset="70%" stopColor="hsl(42, 75%, 55%)" stopOpacity="0.5" />
                <stop offset="100%" stopColor="hsl(42, 75%, 55%)" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="lineGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="hsl(42, 75%, 55%)" stopOpacity="0" />
                <stop offset="50%" stopColor="hsl(42, 75%, 55%)" stopOpacity="0.25" />
                <stop offset="100%" stopColor="hsl(42, 75%, 55%)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <motion.path
              d="M-100,300 Q300,200 600,350 T1200,250 T1800,350"
              fill="none"
              stroke="url(#lineGradient1)"
              strokeWidth="1.5"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 2, delay: 0.5, ease: "easeOut" }}
            />
            <motion.path
              d="M-100,500 Q400,400 800,550 T1400,450"
              fill="none"
              stroke="url(#lineGradient2)"
              strokeWidth="1"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 2, delay: 0.8, ease: "easeOut" }}
            />
          </svg>
        </div>
        
        {/* Hero Content */}
        <div className="relative min-h-screen flex flex-col justify-end pb-16 md:pb-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <motion.div 
              className="max-w-5xl"
              initial="initial"
              animate="animate"
              variants={staggerContainer}
            >
              {/* Badge Label */}
              <motion.div 
                className="mb-6 md:mb-8"
                variants={fadeInUp}
              >
                <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-gradient-to-r from-primary/25 to-primary/10 border border-primary/40 backdrop-blur-md shadow-lg shadow-primary/10">
                  <Star className="w-4 h-4 text-primary fill-primary/30" />
                  <span className="text-xs md:text-sm font-bold tracking-[0.15em] text-primary uppercase">
                    Creator Profit Method
                  </span>
                </div>
              </motion.div>

              <motion.h1 
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold leading-[1.1] tracking-tight mb-5 sm:mb-6 md:mb-8"
                variants={fadeInUp}
                data-testid="text-hero-headline"
              >
                <span className="text-white">Aplique o </span>
                <span className="text-primary relative">
                  Creator Profit Method
                  <span className="absolute -bottom-0.5 sm:-bottom-1 left-0 right-0 h-px bg-gradient-to-r from-primary/60 via-primary to-primary/60" />
                </span>
                <span className="text-white"> para gerar de </span>
                <span className="text-primary font-black">U$39.200 a U$168.000</span>
                <span className="text-white"> mensais vendendo globalmente</span>
                <span className="text-white/70 block mt-3 sm:mt-4 text-base sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-normal leading-relaxed">
                  Seja com seu produto digital ou afiliação.
                </span>
              </motion.h1>

              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
                <a href={APPLY_URL} data-testid="button-hero-cta" className="w-full sm:w-auto">
                  <Button size="lg" variant="default" className="font-bold text-xs sm:text-sm md:text-base px-5 sm:px-6 md:px-8 py-4 sm:py-5 md:py-6 h-auto shadow-2xl shadow-primary/50 gap-2 sm:gap-2.5 group relative overflow-visible w-full sm:w-auto justify-center">
                    <span className="relative z-10">QUERO ME APLICAR</span>
                    <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5 group-hover:translate-x-1 transition-transform relative z-10 flex-shrink-0" aria-hidden="true" />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Button>
                </a>
                <button
                  onClick={() => scrollToSection("mudanca")}
                  className="text-white/60 flex items-center justify-center gap-2 hover:text-white transition-all px-4 sm:px-5 py-2.5 sm:py-3 rounded-full hover:bg-white/5 border border-white/10 hover:border-white/20"
                  data-testid="button-learn-more"
                >
                  <span className="text-xs sm:text-sm font-medium">Saiba mais</span>
                  <ChevronDown className="w-3.5 sm:w-4 h-3.5 sm:h-4 animate-bounce" />
                </button>
              </motion.div>

              {/* Trust Indicators */}
              <motion.div 
                className="mt-8 sm:mt-10 md:mt-14 flex flex-wrap items-center gap-2 sm:gap-3 md:gap-4 lg:gap-6"
                variants={fadeInUp}
              >
                {[
                  { icon: Globe, text: "Vendas Globais" },
                  { icon: DollarSign, text: "Ganhe em Dólar" },
                  { icon: Euro, text: "Ganhe em Euro" },
                  { icon: Zap, text: "Resultados Rápidos" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 md:px-4 py-1.5 sm:py-2 rounded-full bg-white/5 border border-white/10">
                    <item.icon className="w-3 sm:w-3.5 md:w-4 h-3 sm:h-3.5 md:h-4 text-primary" />
                    <span className="text-[10px] sm:text-xs md:text-sm text-white/70 font-medium">{item.text}</span>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            className="absolute bottom-6 left-1/2 -translate-x-1/2"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.6 }}
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-white/30"
            >
              <ChevronDown className="h-8 w-8" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Scrolling Marquee Between Sections */}
      <div className="relative py-8 md:py-10 bg-background overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-primary/10 to-primary/5" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background z-10 pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <motion.div 
          className="flex whitespace-nowrap"
          animate={{ x: [0, -1500] }}
          transition={{ 
            duration: 20, 
            repeat: Infinity, 
            ease: "linear"
          }}
        >
          {[...Array(8)].map((_, i) => (
            <div key={i} className="flex items-center gap-10 md:gap-16 px-5 md:px-8">
              <span className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary to-amber-400">
                CREATOR PROFIT METHOD
              </span>
              <div className="flex items-center justify-center">
                <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-gradient-to-br from-primary to-amber-500 shadow-lg shadow-primary/50" />
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scrolling Badges - "Você não precisa" Section */}
      <div className="relative py-10 md:py-14 bg-background overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/[0.02] to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background z-10 pointer-events-none" />
        
        <div className="space-y-4 md:space-y-5">
          {/* Row 1 - Scrolling Left */}
          <motion.div 
            className="flex whitespace-nowrap"
            animate={{ x: [0, -2000] }}
            transition={{ 
              duration: 30, 
              repeat: Infinity, 
              ease: "linear"
            }}
          >
            {[...Array(6)].map((_, i) => (
              <div key={i} className="flex items-center gap-4 md:gap-6 px-2 md:px-3">
                <div className="px-5 md:px-6 py-3 md:py-3.5 rounded-lg border border-white/20 bg-white/[0.03] backdrop-blur-sm">
                  <span className="text-sm md:text-base font-medium text-white/80 tracking-wide">VOCÊ NÃO PRECISA ENTENDER SOBRE MARKETING DIGITAL</span>
                </div>
                <div className="px-5 md:px-6 py-3 md:py-3.5 rounded-lg border border-white/20 bg-white/[0.03] backdrop-blur-sm">
                  <span className="text-sm md:text-base font-medium text-white/80 tracking-wide">VOCÊ NÃO PRECISA FALAR INGLÊS</span>
                </div>
                <div className="px-5 md:px-6 py-3 md:py-3.5 rounded-lg border border-white/20 bg-white/[0.03] backdrop-blur-sm">
                  <span className="text-sm md:text-base font-medium text-white/80 tracking-wide">VOCÊ NÃO PRECISA APARECER</span>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Row 2 - Scrolling Right */}
          <motion.div 
            className="flex whitespace-nowrap"
            animate={{ x: [-2000, 0] }}
            transition={{ 
              duration: 35, 
              repeat: Infinity, 
              ease: "linear"
            }}
          >
            {[...Array(6)].map((_, i) => (
              <div key={i} className="flex items-center gap-4 md:gap-6 px-2 md:px-3">
                <div className="px-5 md:px-6 py-3 md:py-3.5 rounded-lg border border-white/20 bg-white/[0.03] backdrop-blur-sm">
                  <span className="text-sm md:text-base font-medium text-white/80 tracking-wide">VOCÊ NÃO PRECISA TER EXPERIÊNCIA</span>
                </div>
                <div className="px-5 md:px-6 py-3 md:py-3.5 rounded-lg border border-white/20 bg-white/[0.03] backdrop-blur-sm">
                  <span className="text-sm md:text-base font-medium text-white/80 tracking-wide">VOCÊ NÃO PRECISA INVESTIR ALTO</span>
                </div>
                <div className="px-5 md:px-6 py-3 md:py-3.5 rounded-lg border border-white/20 bg-white/[0.03] backdrop-blur-sm">
                  <span className="text-sm md:text-base font-medium text-white/80 tracking-wide">VOCÊ NÃO PRECISA TER PRODUTO</span>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Row 3 - Scrolling Left (faster) */}
          <motion.div 
            className="flex whitespace-nowrap"
            animate={{ x: [0, -2000] }}
            transition={{ 
              duration: 25, 
              repeat: Infinity, 
              ease: "linear"
            }}
          >
            {[...Array(6)].map((_, i) => (
              <div key={i} className="flex items-center gap-4 md:gap-6 px-2 md:px-3">
                <div className="px-5 md:px-6 py-3 md:py-3.5 rounded-lg border border-white/20 bg-white/[0.03] backdrop-blur-sm">
                  <span className="text-sm md:text-base font-medium text-white/80 tracking-wide">VOCÊ NÃO PRECISA ENTENDER SOBRE MARKETING DIGITAL</span>
                </div>
                <div className="px-5 md:px-6 py-3 md:py-3.5 rounded-lg border border-white/20 bg-white/[0.03] backdrop-blur-sm">
                  <span className="text-sm md:text-base font-medium text-white/80 tracking-wide">VOCÊ NÃO PRECISA FALAR INGLÊS</span>
                </div>
                <div className="px-5 md:px-6 py-3 md:py-3.5 rounded-lg border border-white/20 bg-white/[0.03] backdrop-blur-sm">
                  <span className="text-sm md:text-base font-medium text-white/80 tracking-wide">VOCÊ NÃO PRECISA APARECER</span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Section: Única Coisa que Precisa - Full Image Hero Style */}
      <section id="mudanca" className="relative min-h-screen flex items-center overflow-hidden">
        {/* Full-bleed Background Image */}
        <div className="absolute inset-0">
          <img 
            src={lifestyleImage} 
            alt="Liberdade financeira - Vista para o mar" 
            className="w-full h-full object-cover"
            data-testid="img-lifestyle"
          />
          {/* Layered overlays for depth and readability - Lighter to show details */}
          <div className="absolute inset-0 bg-gradient-to-r from-background/50 via-background/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-purple-900/10" />
        </div>
        
        {/* Content Container */}
        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: Text Content */}
            <motion.div 
              className="text-left"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Decorative badge */}
              <motion.div 
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-primary/20 backdrop-blur-sm border border-primary/30 mb-6 md:mb-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                <Zap className="w-4 h-4 text-primary" />
                <span className="text-xs font-bold tracking-[0.15em] text-primary uppercase">Transformação</span>
              </motion.div>
              
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-5 sm:mb-6 leading-[1.12] text-white" data-testid="text-section-change-title">
                Essa é a única coisa
                <br className="hidden sm:block" />
                <span className="sm:hidden"> </span>que você precisa para
                <br className="hidden sm:block" />
                <span className="sm:hidden"> </span><span className="text-primary">mudar de vida</span> ainda em 2025...
              </h2>
              
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/85 max-w-xl leading-relaxed mb-6 sm:mb-8">
                Você só precisa aplicar o passo a passo pronto do{" "}
                <span className="text-primary font-semibold">Creator Profit Method</span>{" "}
                — específico para o seu caso!
              </p>

              {/* Growth Area Chart - Animated Premium Design */}
              <motion.div 
                className="w-full max-w-lg mb-6"
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                data-testid="graphic-growth-chart"
              >
                <div className="relative bg-gradient-to-br from-background/50 via-background/30 to-background/50 backdrop-blur-xl rounded-2xl p-5 sm:p-6 border border-white/15 shadow-2xl shadow-primary/10">
                  {/* Decorative glow */}
                  <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-primary/5 to-primary/20 rounded-2xl blur-xl opacity-50" />
                  
                  {/* Chart Header */}
                  <motion.div 
                    className="relative flex items-center justify-between mb-4"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                      <span className="text-xs font-bold text-primary uppercase tracking-wider">Faturamento</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/20 border border-primary/30">
                      <TrendingUp className="w-3 h-3 text-primary" />
                      <span className="text-[10px] font-bold text-primary">+R$500k</span>
                    </div>
                  </motion.div>

                  {/* Area Chart with Recharts */}
                  <div className="relative h-40 sm:h-48">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={[
                          { month: "Início", value: 0 },
                          { month: "Mês 1", value: 60 },
                          { month: "Mês 3", value: 100 },
                          { month: "Mês 5", value: 250 },
                          { month: "Mês 7", value: 500 }
                        ]}
                        margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                      >
                        <defs>
                          <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="hsl(42, 85%, 55%)" stopOpacity={0.8} />
                            <stop offset="50%" stopColor="hsl(42, 75%, 50%)" stopOpacity={0.4} />
                            <stop offset="100%" stopColor="hsl(42, 65%, 40%)" stopOpacity={0.1} />
                          </linearGradient>
                          <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="hsl(42, 85%, 60%)" />
                            <stop offset="100%" stopColor="hsl(42, 90%, 70%)" />
                          </linearGradient>
                        </defs>
                        <XAxis 
                          dataKey="month" 
                          axisLine={false}
                          tickLine={false}
                          tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 10, fontWeight: 500 }}
                          interval={0}
                        />
                        <YAxis hide domain={[0, 550]} />
                        <Tooltip 
                          content={({ active, payload }) => {
                            if (active && payload && payload.length) {
                              const value = payload[0].value as number;
                              return (
                                <div className="bg-background/95 backdrop-blur-md px-3 py-2 rounded-lg border border-primary/40 shadow-xl">
                                  <p className="text-primary font-bold text-sm">
                                    {value === 0 ? 'R$0' : `+R$${value}k`}
                                  </p>
                                </div>
                              );
                            }
                            return null;
                          }}
                        />
                        <Area
                          type="monotone"
                          dataKey="value"
                          stroke="url(#lineGradient)"
                          strokeWidth={3}
                          fill="url(#areaGradient)"
                          animationDuration={2000}
                          animationEasing="ease-out"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                    
                    {/* Animated pulse dot at the end */}
                    <motion.div
                      className="absolute right-2 top-2 w-3 h-3"
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 2, duration: 0.5 }}
                    >
                      <div className="absolute inset-0 bg-primary rounded-full animate-ping opacity-50" />
                      <div className="absolute inset-0 bg-primary rounded-full shadow-lg shadow-primary/50" />
                    </motion.div>
                  </div>
                  
                  {/* Bottom Stats */}
                  <motion.div 
                    className="relative flex justify-between mt-4 pt-4 border-t border-white/10"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 1.5, duration: 0.5 }}
                  >
                    <div className="text-center">
                      <p className="text-[10px] text-white/50 uppercase tracking-wider">Início</p>
                      <p className="text-sm font-bold text-white/80">R$0</p>
                    </div>
                    <div className="text-center">
                      <p className="text-[10px] text-white/50 uppercase tracking-wider">Mês 7</p>
                      <p className="text-sm font-bold text-primary">+R$500k</p>
                    </div>
                  </motion.div>
                </div>
              </motion.div>

              {/* Consistency Message */}
              <motion.div
                className="flex items-center gap-2 mb-8"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8, duration: 0.5 }}
              >
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                <p className="text-sm md:text-base text-white/80 font-medium">
                  Resultados reais com <span className="text-primary font-bold">consistência</span> e método validado
                </p>
              </motion.div>

              {/* CTA Button */}
              <motion.a 
                href={APPLY_URL}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 0.6 }}
                data-testid="button-transformation-cta"
              >
                <Button size="lg" variant="default" className="font-bold text-xs sm:text-sm md:text-base px-6 sm:px-8 md:px-10 py-4 sm:py-5 md:py-6 h-auto shadow-2xl shadow-primary/40 gap-2 sm:gap-2.5 group w-full sm:w-auto">
                  <span className="hidden sm:inline">QUERO TRANSFORMAR MINHA VIDA</span>
                  <span className="sm:hidden">TRANSFORMAR MINHA VIDA</span>
                  <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform flex-shrink-0" />
                </Button>
              </motion.a>
            </motion.div>

            {/* Right: Floating Card with Quote */}
            <motion.div
              className="hidden lg:block"
              initial={{ opacity: 0, x: 40, y: 20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative">
                {/* Decorative glow */}
                <div className="absolute -inset-4 bg-gradient-to-br from-primary/30 via-primary/10 to-transparent rounded-3xl blur-xl" aria-hidden="true" />
                
                {/* Glass card */}
                <div className="relative bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10 shadow-2xl">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                      <Sparkles className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-primary uppercase tracking-wider">Liberdade</p>
                      <p className="text-xs text-white/60">Financeira & Pessoal</p>
                    </div>
                  </div>
                  
                  <p className="text-xl md:text-2xl font-bold text-white leading-relaxed mb-4">
                    "Imagine acordar todos os dias com{" "}
                    <span className="text-primary">liberdade</span>{" "}
                    para viver do jeito que você sempre sonhou..."
                  </p>
                  
                  <p className="text-sm text-white/60">
                    Essa é a realidade de quem aplica o Creator Profit Method.
                  </p>

                  {/* Decorative corner */}
                  <div className="absolute -bottom-3 -right-3 w-20 h-20 bg-gradient-to-br from-primary/40 to-primary/10 rounded-full blur-2xl" aria-hidden="true" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" aria-hidden="true" />
      </section>

      {/* Scrolling Marquee - Reverse Direction */}
      <div className="relative py-8 md:py-10 bg-background overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-primary/10 to-primary/5" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background z-10 pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <motion.div 
          className="flex whitespace-nowrap"
          animate={{ x: [-1500, 0] }}
          transition={{ 
            duration: 20, 
            repeat: Infinity, 
            ease: "linear"
          }}
        >
          {[...Array(8)].map((_, i) => (
            <div key={i} className="flex items-center gap-10 md:gap-16 px-5 md:px-8">
              <span className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary to-amber-400">
                CREATOR PROFIT METHOD
              </span>
              <div className="flex items-center justify-center">
                <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-gradient-to-br from-primary to-amber-500 shadow-lg shadow-primary/50" />
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Section: Perfis - Compact Layout */}
      <section id="perfis" className="relative py-16 sm:py-20 md:py-28 overflow-hidden">
        {/* Full-bleed Background Image */}
        <div className="absolute inset-0">
          <img 
            src={profilesImage} 
            alt="Guilherme Gomes - Mentor" 
            className="w-full h-full object-cover object-top"
            data-testid="img-profiles"
          />
          {/* Layered overlays for readability */}
          <div className="absolute inset-0 bg-background/60 sm:bg-gradient-to-l sm:from-background/70 sm:via-background/40 sm:to-background/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-background/30" />
        </div>
        
        {/* Content Container */}
        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
            {/* Left side - Empty to show the image on desktop */}
            <div className="hidden lg:block" />

            {/* Right: Content */}
            <motion.div 
              className="text-left lg:text-right"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {/* Decorative badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 lg:px-4 lg:py-2 rounded-full bg-primary/20 backdrop-blur-sm border border-primary/30 mb-4 sm:mb-6 lg:mb-8">
                <Target className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-primary" />
                <span className="text-[10px] sm:text-xs lg:text-sm font-bold tracking-[0.12em] text-primary uppercase">Para Quem É</span>
              </div>
              
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-5 sm:mb-6 lg:mb-8 leading-[1.2] text-white" data-testid="text-section-profiles-title">
                Se você se encaixa em um desses perfis, o{" "}
                <span className="text-primary">Creator Profit Method</span>{" "}
                é pra você!
              </h2>

              {/* Profile Cards - Simple Grid */}
              <div className="space-y-2 sm:space-y-3 lg:space-y-4">
                {profileItems.map((item, index) => (
                  <motion.div 
                    key={index}
                    className="group"
                    data-testid={`card-profile-${index + 1}`}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.4 }}
                  >
                    <div className="relative bg-background/60 backdrop-blur-xl rounded-lg lg:rounded-xl p-3 sm:p-4 lg:p-5 border border-white/15 group-hover:border-primary/40 transition-all duration-300 hover-elevate shadow-lg shadow-black/15">
                      <div className="flex items-center gap-3 lg:gap-4">
                        <div className="flex-shrink-0" aria-hidden="true">
                          <div className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-lg lg:rounded-xl bg-primary/25 flex items-center justify-center border border-primary/35">
                            <item.icon className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-primary" />
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5 mb-0.5 lg:mb-1">
                            <span className="text-[10px] sm:text-xs lg:text-sm text-primary font-bold tracking-wide uppercase">{item.label}</span>
                            <CheckCircle2 className="w-2.5 h-2.5 lg:w-3 lg:h-3 text-primary/70" />
                          </div>
                          <p className="text-white/90 leading-snug text-xs sm:text-sm lg:text-base">
                            {item.text}
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* CTA Button */}
              <motion.a 
                href={APPLY_URL}
                className="inline-block mt-5 sm:mt-6 w-full sm:w-auto"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.5 }}
                data-testid="button-profiles-cta"
              >
                <Button size="lg" variant="default" className="font-bold text-xs sm:text-sm px-6 sm:px-8 py-3.5 sm:py-4 h-auto shadow-2xl shadow-primary/40 gap-2 group w-full sm:w-auto justify-center">
                  QUERO FAZER PARTE
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform flex-shrink-0" />
                </Button>
              </motion.a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Scrolling Marquee - Before Resultados */}
      <div className="relative py-8 md:py-10 bg-background overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-primary/10 to-primary/5" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background z-10 pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <motion.div 
          className="flex whitespace-nowrap"
          animate={{ x: [0, -1500] }}
          transition={{ 
            duration: 20, 
            repeat: Infinity, 
            ease: "linear"
          }}
        >
          {[...Array(8)].map((_, i) => (
            <div key={i} className="flex items-center gap-10 md:gap-16 px-5 md:px-8">
              <span className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary to-amber-400">
                CREATOR PROFIT METHOD
              </span>
              <div className="flex items-center justify-center">
                <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-gradient-to-br from-primary to-amber-500 shadow-lg shadow-primary/50" />
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Section: Resultados */}
      <section id="resultados" className="relative py-16 sm:py-20 md:py-28 overflow-hidden">
        {/* Background with gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-blue-900/10" />
        
        {/* Content Container */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative w-full">
          <motion.div 
            className="text-center mb-10 sm:mb-12 md:mb-16 lg:mb-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 lg:px-4 lg:py-2 rounded-full bg-gradient-to-r from-primary/20 to-primary/10 backdrop-blur-md border border-primary/30 mb-4 sm:mb-6 lg:mb-8 shadow-lg shadow-primary/10">
              <TrendingUp className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-primary" />
              <span className="text-[10px] sm:text-xs lg:text-sm font-bold tracking-[0.12em] text-primary uppercase">Resultados Reais</span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold leading-[1.2] text-white drop-shadow-lg mb-4 sm:mb-6 lg:mb-8" data-testid="text-section-results-title">
              Resultados
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-white/85 max-w-3xl lg:max-w-4xl mx-auto leading-relaxed" data-testid="text-results-quote">
              "Enquanto todos estavam focados em um <span className="text-red-500 font-semibold">oceano vermelho</span>, com diversas competições, eu estava nadando um <span className="text-primary font-semibold">mar azul</span> literalmente sozinho."
            </p>
          </motion.div>

          {/* Results - Mobile Horizontal Scroll */}
          <div className="md:hidden">
            <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
              {[
                { src: resultImage1, alt: "Resultado - Lucro R$ 23.027,47", label: "Lucro", value: "R$ 23.027" },
                { src: resultImage2, alt: "Resultado - Vendas R$ 121.911,38", label: "Vendas", value: "R$ 121.911" },
                { src: resultImage3, alt: "Resultado - Lucro R$ 18.143,25", label: "Lucro", value: "R$ 18.143" },
                { src: resultImage4, alt: "Resultado - Vendas R$ 100.851,77", label: "Vendas", value: "R$ 100.851" },
                { src: resultImage5, alt: "Resultado - Lucro R$ 34.669,97", label: "Lucro", value: "R$ 34.669" },
                { src: resultImage6, alt: "Resultado - Vendas R$ 36.800,17", label: "Vendas", value: "R$ 36.800" }
              ].map((image, index) => (
                <motion.div 
                  key={index}
                  className="flex-shrink-0 w-[70vw] max-w-[280px] snap-center first:ml-4 last:mr-4"
                  data-testid={`card-result-mobile-${index + 1}`}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <button 
                    onClick={() => setSelectedImage({ src: image.src, alt: image.alt })}
                    className="relative bg-background/40 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/15 shadow-xl shadow-black/20 w-full text-left cursor-pointer active:scale-[0.98] transition-transform"
                    data-testid={`button-open-image-${index + 1}`}
                  >
                    {/* Zoom indicator */}
                    <div className="absolute top-3 right-3 z-10 bg-background/80 backdrop-blur-md rounded-full p-2 border border-white/20">
                      <ZoomIn className="w-4 h-4 text-white/80" />
                    </div>
                    {/* Image */}
                    <div className="aspect-[9/16] relative overflow-hidden">
                      <img 
                        src={image.src} 
                        alt={image.alt}
                        className="w-full h-full object-cover object-top"
                      />
                      {/* Gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                    </div>
                    {/* Label at bottom */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background/95 to-transparent">
                      <p className="text-[10px] text-primary font-bold uppercase tracking-wider mb-1">{image.label}</p>
                      <p className="text-lg font-bold text-white">{image.value}</p>
                    </div>
                  </button>
                </motion.div>
              ))}
            </div>
            {/* Scroll indicator */}
            <div className="flex justify-center gap-1.5 mt-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="w-2 h-2 rounded-full bg-white/20" />
              ))}
            </div>
            <p className="text-center text-xs text-white/50 mt-3">Toque para ampliar</p>
          </div>

          {/* Results - Desktop Grid */}
          <div className="hidden md:grid md:grid-cols-3 gap-5 lg:gap-8">
            {[
              { src: resultImage1, alt: "Resultado - Lucro R$ 23.027,47", label: "Lucro Diário", value: "R$ 23.027" },
              { src: resultImage2, alt: "Resultado - Vendas R$ 121.911,38", label: "Vendas Totais", value: "R$ 121.911" },
              { src: resultImage3, alt: "Resultado - Lucro R$ 18.143,25", label: "Lucro + ROAS 6.14", value: "R$ 18.143" },
              { src: resultImage4, alt: "Resultado - Vendas R$ 100.851,77", label: "Vendas Totais", value: "R$ 100.851" },
              { src: resultImage5, alt: "Resultado - Lucro R$ 34.669,97", label: "Lucro + ROI 4.99", value: "R$ 34.669" },
              { src: resultImage6, alt: "Resultado - Vendas R$ 36.800,17", label: "Vendas Totais", value: "R$ 36.800" }
            ].map((image, index) => (
              <motion.div 
                key={index}
                className="group relative"
                data-testid={`card-result-${index + 1}`}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <button
                  onClick={() => setSelectedImage({ src: image.src, alt: image.alt })}
                  className="relative w-full bg-background/40 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/10 hover:border-primary/40 transition-all duration-300 shadow-lg shadow-black/20 cursor-pointer group"
                  data-testid={`button-open-desktop-image-${index + 1}`}
                >
                  {/* Zoom indicator */}
                  <div className="absolute top-4 right-4 z-10 bg-background/80 backdrop-blur-md rounded-full p-2.5 border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ZoomIn className="w-4 h-4 text-white/80" />
                  </div>
                  <div className="aspect-[9/16] relative overflow-hidden">
                    <img 
                      src={image.src} 
                      alt={image.alt}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  {/* Label overlay on hover */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 lg:p-5 bg-gradient-to-t from-background/95 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-[10px] lg:text-xs text-primary font-bold uppercase tracking-wider mb-1">{image.label}</p>
                    <p className="text-lg lg:text-xl font-bold text-white">{image.value}</p>
                  </div>
                </button>
              </motion.div>
            ))}
          </div>

          {/* CTA Button */}
          <motion.div 
            className="text-center mt-8 sm:mt-10 md:mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <a href={APPLY_URL} data-testid="button-results-cta" className="inline-block w-full sm:w-auto">
              <Button size="lg" variant="default" className="font-bold text-xs sm:text-sm px-6 sm:px-8 py-3.5 sm:py-4 h-auto shadow-2xl shadow-primary/50 gap-2 group w-full sm:w-auto justify-center">
                <span className="hidden sm:inline">QUERO RESULTADOS ASSIM</span>
                <span className="sm:hidden">QUERO ESSES RESULTADOS</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform flex-shrink-0" aria-hidden="true" />
              </Button>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Scrolling Marquee */}
      <div className="relative py-8 md:py-10 bg-background overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-primary/10 to-primary/5" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background z-10 pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <motion.div 
          className="flex whitespace-nowrap"
          animate={{ x: [-1500, 0] }}
          transition={{ 
            duration: 20, 
            repeat: Infinity, 
            ease: "linear"
          }}
        >
          {[...Array(8)].map((_, i) => (
            <div key={i} className="flex items-center gap-10 md:gap-16 px-5 md:px-8">
              <span className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary to-amber-400">
                CREATOR PROFIT METHOD
              </span>
              <div className="flex items-center justify-center">
                <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-gradient-to-br from-primary to-amber-500 shadow-lg shadow-primary/50" />
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Section: Por que o Creator Profit Method - Compact Layout */}
      <section id="porque" className="relative py-16 sm:py-20 md:py-28 overflow-hidden">
        {/* Full-bleed Background Image */}
        <div className="absolute inset-0">
          <img 
            src={porqueBackgroundImage} 
            alt="Lifestyle - Vista para o mar" 
            className="w-full h-full object-cover object-center"
            data-testid="img-porque-background"
          />
          {/* Harmonized overlays for depth and readability */}
          <div className="absolute inset-0 bg-background/60 sm:bg-gradient-to-b sm:from-background/50 sm:via-background/35 sm:to-background/50" />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-purple-900/10" />
        </div>
        
        {/* Content Container */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative w-full">
          <motion.div 
            className="text-center mb-8 sm:mb-10 md:mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-primary/20 to-primary/10 backdrop-blur-md border border-primary/30 mb-4 sm:mb-6 shadow-lg shadow-primary/10">
              <Award className="w-3.5 h-3.5 text-primary" />
              <span className="text-[10px] sm:text-xs font-bold tracking-[0.12em] text-primary uppercase">Vantagens</span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold leading-[1.2] text-white drop-shadow-lg" data-testid="text-section-why-title">
              Por que aplicar o{" "}
              <span className="text-primary">Creator Profit Method?</span>
            </h2>
          </motion.div>

          {/* Benefits Grid - Optimized for Desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5 max-w-7xl mx-auto">
            {benefitItems.map((benefit, index) => (
              <motion.div 
                key={index}
                className="group relative"
                data-testid={`card-benefit-${index + 1}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
              >
                <div className="relative bg-background/70 backdrop-blur-xl rounded-xl p-4 sm:p-5 lg:p-6 h-full border border-white/[0.12] group-hover:border-primary/40 transition-all duration-300 hover-elevate shadow-lg shadow-black/15">
                  {/* Desktop: Vertical Layout / Mobile: Horizontal Layout */}
                  <div className="flex items-start gap-3 lg:flex-col lg:gap-4">
                    <div className="flex-shrink-0 relative lg:flex lg:items-center lg:gap-3" aria-hidden="true">
                      <span className="text-2xl sm:text-3xl lg:text-4xl font-black bg-gradient-to-b from-primary/70 to-primary/30 bg-clip-text text-transparent">{benefit.num}</span>
                      <benefit.icon className="hidden lg:block w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 mb-1.5 lg:mb-2">
                        <benefit.icon className="w-3.5 h-3.5 text-primary flex-shrink-0 lg:hidden" />
                        <h3 className="text-sm sm:text-base lg:text-lg font-bold text-foreground leading-tight">
                          {benefit.title}
                        </h3>
                      </div>
                      <p className="text-muted-foreground leading-snug mb-2 lg:mb-3 text-xs sm:text-sm lg:text-base">
                        {benefit.desc}
                      </p>
                      <div className="inline-flex items-center gap-1.5 px-2 py-1 lg:px-3 lg:py-1.5 rounded-md bg-primary/15 border border-primary/25 backdrop-blur-sm">
                        <CheckCircle2 className="w-3 h-3 lg:w-4 lg:h-4 text-primary flex-shrink-0" />
                        <p className="text-primary font-semibold text-[10px] sm:text-xs lg:text-sm leading-tight">
                          {benefit.highlight}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            className="text-center mt-6 sm:mt-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <a href={APPLY_URL} data-testid="button-why-cta" className="inline-block w-full sm:w-auto">
              <Button size="lg" variant="default" className="font-bold text-xs sm:text-sm px-6 sm:px-8 py-3.5 sm:py-4 h-auto shadow-2xl shadow-primary/50 gap-2 group w-full sm:w-auto justify-center">
                <span className="hidden sm:inline">QUERO ME APLICAR PRA CONSULTORIA</span>
                <span className="sm:hidden">APLICAR CONSULTORIA</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform flex-shrink-0" aria-hidden="true" />
              </Button>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Scrolling Marquee - Reverse Direction */}
      <div className="relative py-8 md:py-10 bg-background overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-primary/10 to-primary/5" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background z-10 pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <motion.div 
          className="flex whitespace-nowrap"
          animate={{ x: [-1500, 0] }}
          transition={{ 
            duration: 20, 
            repeat: Infinity, 
            ease: "linear"
          }}
        >
          {[...Array(8)].map((_, i) => (
            <div key={i} className="flex items-center gap-10 md:gap-16 px-5 md:px-8">
              <span className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary to-amber-400">
                CREATOR PROFIT METHOD
              </span>
              <div className="flex items-center justify-center">
                <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-gradient-to-br from-primary to-amber-500 shadow-lg shadow-primary/50" />
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Section: Sobre o Mentor - Optimized for Desktop */}
      <section id="mentor" className="relative py-16 sm:py-20 md:py-28 lg:py-32 overflow-hidden">
        {/* Full-bleed Background Image */}
        <div className="absolute inset-0">
          <img 
            src={mentorImage} 
            alt="Guilherme Gomes - Criador do Creator Profit Method" 
            className="w-full h-full object-cover object-top"
            data-testid="img-mentor"
          />
          {/* Optimized overlays for mobile and desktop */}
          <div className="absolute inset-0 bg-background/50 sm:bg-gradient-to-r sm:from-background/70 sm:via-background/30 sm:to-transparent lg:from-background/80 lg:via-background/20 lg:to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-background/20" />
        </div>
        
        {/* Content Container */}
        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-20 xl:gap-28 items-start">
            {/* Left: Content */}
            <motion.div 
              className="text-left"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {/* Decorative badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 lg:px-4 lg:py-2 rounded-full bg-primary/20 backdrop-blur-sm border border-primary/30 mb-4 sm:mb-6 lg:mb-8">
                <Sparkles className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-primary" />
                <span className="text-[10px] sm:text-xs lg:text-sm font-bold tracking-[0.12em] text-primary uppercase">Seu Mentor</span>
              </div>
              
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black mb-1 tracking-tight text-white" data-testid="text-mentor-name">
                Guilherme
              </h2>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black text-primary mb-4 sm:mb-6 lg:mb-8 tracking-tight">
                GOMES
              </h2>

              <div className="space-y-2.5 sm:space-y-3 lg:space-y-4 max-w-xl lg:max-w-2xl">
                <p className="text-xs sm:text-sm md:text-base lg:text-lg text-white/90 leading-relaxed" data-testid="text-mentor-bio-1">
                  Um empresário que encontrou uma oportunidade perfeita de mercado e está prestes a te passar a mesma oportunidade.
                </p>

                <p className="text-xs sm:text-sm md:text-base lg:text-lg text-white/90 leading-relaxed" data-testid="text-mentor-bio-2">
                  Iniciou no mercado digital no começo de 2023 e alcançou resultados surpreendentes em tempo recorde.
                </p>

                <p className="text-xs sm:text-sm md:text-base lg:text-lg text-white/90 leading-relaxed" data-testid="text-mentor-bio-3">
                  Guilherme está disposto a te passar o <span className="text-primary font-semibold">Creator Profit Method</span> completo e específico para o seu caso!
                </p>
              </div>

              {/* CTA Button */}
              <motion.div 
                className="mt-5 sm:mt-6 lg:mt-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                <a href={APPLY_URL} data-testid="button-mentor-cta" className="inline-block w-full sm:w-auto">
                  <Button size="lg" variant="default" className="font-bold text-xs sm:text-sm lg:text-base px-6 sm:px-8 lg:px-10 py-3.5 sm:py-4 lg:py-5 h-auto shadow-2xl shadow-primary/40 gap-2 group w-full sm:w-auto justify-center">
                    <span className="hidden sm:inline">APLICAR PARA CONSULTORIA</span>
                    <span className="sm:hidden">APLICAR CONSULTORIA</span>
                    <ArrowRight className="w-4 h-4 lg:w-5 lg:h-5 group-hover:translate-x-1 transition-transform flex-shrink-0" />
                  </Button>
                </a>
              </motion.div>
            </motion.div>

            {/* Right side - Empty to show the image */}
            <div className="hidden lg:block" />
          </div>
        </div>
      </section>

      {/* Scrolling Marquee Before Footer */}
      <div className="relative py-8 md:py-10 bg-background overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-primary/10 to-primary/5" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background z-10 pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <motion.div 
          className="flex whitespace-nowrap"
          animate={{ x: [0, -1500] }}
          transition={{ 
            duration: 20, 
            repeat: Infinity, 
            ease: "linear"
          }}
        >
          {[...Array(8)].map((_, i) => (
            <div key={i} className="flex items-center gap-10 md:gap-16 px-5 md:px-8">
              <span className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary to-amber-400">
                CREATOR PROFIT METHOD
              </span>
              <div className="flex items-center justify-center">
                <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-gradient-to-br from-primary to-amber-500 shadow-lg shadow-primary/50" />
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="py-12 md:py-16 relative">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/3 to-transparent" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <motion.div 
              className="flex items-center gap-3" 
              data-testid="footer-logo"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <img 
                src={logoImage} 
                alt="Creator Profit Method" 
                className="h-8 w-auto opacity-70 hover:opacity-100 transition-opacity"
              />
            </motion.div>
            
            <motion.p 
              className="text-xs md:text-sm text-muted-foreground/70" 
              data-testid="text-footer-copyright"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Guilherme Gomes 2025. Todos os direitos reservados.
            </motion.p>

            <motion.button
              onClick={() => scrollToSection("hero")}
              className="text-xs md:text-sm text-muted-foreground/70 transition-all flex items-center gap-2 hover:text-foreground px-4 py-2 rounded-full hover:bg-white/5 border border-transparent hover:border-white/10"
              data-testid="button-back-to-top"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              voltar ao topo
              <ChevronDown className="w-4 h-4 rotate-180" aria-hidden="true" />
            </motion.button>
          </div>
        </div>
      </footer>

      {/* Image Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-md p-4 md:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setSelectedImage(null)}
            data-testid="modal-image-lightbox"
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 md:top-6 md:right-6 z-10 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full p-3 border border-white/20 active:scale-95 transition-all duration-200"
              data-testid="button-close-lightbox"
            >
              <X className="w-6 h-6 text-white" />
            </button>

            {/* Image container */}
            <motion.div
              className="relative max-w-full max-h-[90vh] md:max-h-[85vh] overflow-hidden rounded-xl md:rounded-2xl shadow-2xl shadow-black/50"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="max-w-full max-h-[85vh] md:max-h-[80vh] w-auto h-auto object-contain rounded-xl md:rounded-2xl"
              />
            </motion.div>

            {/* Instruction text - different for mobile vs desktop */}
            <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/60 text-sm md:text-base">
              <span className="md:hidden">Toque fora da imagem para fechar</span>
              <span className="hidden md:inline">Clique fora da imagem ou pressione ESC para fechar</span>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
