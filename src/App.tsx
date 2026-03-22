/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Stethoscope, 
  HeartPulse, 
  Baby, 
  UserRound, 
  Brain, 
  Activity, 
  Apple, 
  Sparkles,
  CheckCircle2,
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  ChevronRight,
  Star,
  Menu,
  X,
  Instagram
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Especialidades', href: '#especialidades' },
    { name: 'Diferenciais', href: '#diferenciais' },
    { name: 'Exames', href: '#exames' },
    { name: 'Contato', href: '#contato' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white">
            <HeartPulse size={24} />
          </div>
          <div className="flex flex-col notranslate">
            <span className={`font-display font-bold text-xl leading-none ${isScrolled ? 'text-primary' : 'text-white'}`}>Saúde & Bem-Estar</span>
            <span className={`text-[10px] uppercase tracking-widest font-semibold ${isScrolled ? 'text-slate-500' : 'text-white/80'}`}>Tramandaí</span>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`text-sm font-medium transition-colors hover:text-secondary ${isScrolled ? 'text-slate-600' : 'text-white'}`}
            >
              {link.name}
            </a>
          ))}
          <a href="https://api.whatsapp.com/send?phone=5551990026595&text=" target="_blank" rel="noreferrer" className="btn-secondary py-2 px-6 text-sm">
            Agendar Agora
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-primary" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} className={isScrolled ? 'text-primary' : 'text-white'} /> : <Menu size={28} className={isScrolled ? 'text-primary' : 'text-white'} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white shadow-xl p-6 flex flex-col gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-slate-600 font-medium py-2 border-b border-slate-100"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a href="https://api.whatsapp.com/send?phone=5551990026595&text=" target="_blank" rel="noreferrer" className="btn-secondary text-center mt-2">
              Falar no WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 pb-32 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://lh3.googleusercontent.com/d/1rwVIh2rqDMs6S2ncpF01j-N_-SmsJPuj" 
          alt="Clínica Moderna" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-transparent"></div>
      </div>

      <div className="section-padding relative z-10 w-full">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl text-white -mt-12 md:-mt-20"
        >
          <span className="inline-block px-4 py-1 bg-secondary/20 border border-secondary/30 rounded-full text-secondary font-semibold text-sm mb-6 backdrop-blur-sm">
            Sua saúde em boas mãos
          </span>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Cuidando da sua saúde com <span className="text-secondary">excelência</span> em Tramandaí
          </h1>
          <p className="text-lg md:text-xl text-white/80 mb-10 leading-relaxed">
            Atendimento humanizado e acessível com diversas especialidades em um só lugar. Tecnologia de ponta e profissionais qualificados para você e sua família.
          </p>
        </motion.div>
      </div>

      {/* Floating Stats */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-full max-w-5xl px-6 hidden lg:block">
        <div className="grid grid-cols-4 gap-6">
          {[
            { label: 'Especialidades', value: '15+' },
            { label: 'Pacientes Felizes', value: '2 mil+' },
            { label: 'Anos de Experiência', value: '4+' },
            { label: 'Exames Realizados', value: '3 mil+' },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="glass-card p-6 rounded-2xl text-center"
            >
              <div className="text-3xl font-bold text-primary mb-1">{stat.value}</div>
              <div className="text-sm text-slate-500 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="sobre" className="bg-slate-50">
      <div className="section-padding grid md:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=1000" 
              alt="Atendimento Médico" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-2xl shadow-xl hidden md:block max-w-xs">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center text-secondary">
                <Sparkles size={24} />
              </div>
              <span className="font-bold text-primary">Atendimento Humanizado</span>
            </div>
            <p className="text-sm text-slate-500">Priorizamos o seu bem-estar com um olhar atento e cuidadoso para cada necessidade.</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-primary font-bold text-sm uppercase tracking-widest mb-4">Sobre a Clínica</h2>
          <h3 className="text-4xl font-bold text-slate-900 mb-6 leading-tight">
            Referência em saúde e cuidado no litoral gaúcho
          </h3>
          <p className="text-slate-600 mb-8 text-lg leading-relaxed">
            A Clínica Saúde e Bem-Estar Tramandaí nasceu com o propósito de oferecer medicina de alta qualidade com um custo acessível. Nossa estrutura foi planejada para proporcionar conforto e segurança, unindo tecnologia de ponta a um atendimento verdadeiramente humano.
          </p>
          <div className="space-y-4 mb-10">
            {[
              'Equipe multidisciplinar altamente qualificada',
              'Estrutura moderna e equipamentos de última geração',
              'Localização estratégica e fácil acesso',
              'Agendamento rápido e sem burocracia'
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle2 className="text-secondary" size={20} />
                <span className="text-slate-700 font-medium">{item}</span>
              </div>
            ))}
          </div>
          <button className="btn-primary">Saiba Mais Sobre Nós</button>
        </motion.div>
      </div>
    </section>
  );
};

const Specialties = () => {
  const list = [
    { icon: <Stethoscope />, title: 'Clínica Geral', desc: 'Atendimento completo para diagnósticos e acompanhamento preventivo.' },
    { icon: <HeartPulse />, title: 'Cardiologia', desc: 'Cuidado especializado com o seu coração e sistema circulatório.' },
    { icon: <Baby />, title: 'Pediatria', desc: 'Atenção dedicada ao crescimento e saúde dos seus pequenos.' },
    { icon: <UserRound />, title: 'Ginecologia', desc: 'Saúde da mulher em todas as fases da vida com acolhimento.' },
    { icon: <Brain />, title: 'Psicologia', desc: 'Apoio emocional e mental para uma vida mais equilibrada.' },
    { icon: <Activity />, title: 'Fisioterapia', desc: 'Reabilitação e prevenção para sua mobilidade e qualidade de vida.' },
    { icon: <Apple />, title: 'Nutrição', desc: 'Planos alimentares personalizados para seus objetivos de saúde.' },
    { icon: <Sparkles />, title: 'Dermatologia', desc: 'Tratamentos para a saúde e estética da sua pele, cabelos e unhas.' },
  ];

  return (
    <section id="especialidades" className="bg-white">
      <div className="section-padding">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-bold text-sm uppercase tracking-widest mb-4">Nossas Especialidades</h2>
          <h3 className="text-4xl font-bold text-slate-900 mb-6">Cuidado completo em um só lugar</h3>
          <p className="text-slate-500 text-lg">Contamos com uma equipe diversa para atender todas as necessidades da sua família com agilidade e precisão.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {list.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                {item.icon}
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h4>
              <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Differentials = () => {
  const items = [
    { title: 'Atendimento Integrado', desc: 'Todas as especialidades conversam entre si para o melhor diagnóstico.' },
    { title: 'Profissionais Qualificados', desc: 'Médicos e especialistas com vasta experiência e formação de ponta.' },
    { title: 'Preços Acessíveis', desc: 'Saúde de qualidade que cabe no seu bolso, sem abrir mão da excelência.' },
    { title: 'Agendamento Rápido', desc: 'Sistema eficiente para que você não perca tempo esperando.' },
    { title: 'Localização Estratégica', desc: 'No coração de Tramandaí, com fácil acesso para todos.' },
  ];

  return (
    <section id="diferenciais" className="bg-primary text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-secondary/10 skew-x-12 translate-x-1/2"></div>
      <div className="section-padding relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-secondary font-bold text-sm uppercase tracking-widest mb-4">Por que nos escolher?</h2>
            <h3 className="text-4xl font-bold mb-8 leading-tight">Diferenciais que fazem a diferença na sua saúde</h3>
            <div className="space-y-8">
              {items.map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-6"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-secondary flex items-center justify-center font-bold">
                    {i + 1}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                    <p className="text-white/70">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="hidden lg:block">
            <img 
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1000" 
              alt="Médico Sorridente" 
              className="rounded-3xl shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    { title: 'Exames Laboratoriais', desc: 'Coleta rápida e resultados precisos com os melhores laboratórios parceiros.' },
    { title: 'Eletrocardiograma', desc: 'Avaliação cardíaca instantânea com equipamentos de alta tecnologia.' },
    { title: 'Ultrassonografia', desc: 'Exames de imagem detalhados para diversos diagnósticos preventivos.' },
    { title: 'Check-up Completo', desc: 'Bateria de exames e consultas para um panorama geral da sua saúde.' },
  ];

  return (
    <section id="exames" className="bg-slate-50">
      <div className="section-padding">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-bold text-sm uppercase tracking-widest mb-4">Exames e Serviços</h2>
          <h3 className="text-4xl font-bold text-slate-900 mb-6">Diagnósticos precisos para sua tranquilidade</h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
              <h4 className="text-lg font-bold text-primary mb-4">{service.title}</h4>
              <p className="text-slate-500 text-sm leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    { name: 'Maria Silva', role: 'Paciente há 2 anos', text: 'O atendimento é maravilhoso. Os médicos são muito atenciosos e a clínica é super limpa e organizada. Recomendo muito!' },
    { name: 'João Pereira', role: 'Check-up Anual', text: 'Fiz meus exames e consultas tudo no mesmo dia. Muita agilidade e o preço foi o melhor que encontrei em Tramandaí.' },
    { name: 'Ana Costa', role: 'Mãe do Pedro', text: 'A pediatra é um amor! Meu filho se sentiu super à vontade. Finalmente uma clínica que trata as crianças com carinho.' },
    { name: 'Ricardo Santos', role: 'Fisioterapia', text: 'Equipe de fisioterapia nota 10. Estava com dores crônicas e em poucas sessões já senti uma melhora absurda.' },
  ];

  return (
    <section className="bg-white">
      <div className="section-padding">
        <div className="text-center mb-16">
          <h2 className="text-primary font-bold text-sm uppercase tracking-widest mb-4">Depoimentos</h2>
          <h3 className="text-4xl font-bold text-slate-900">O que nossos pacientes dizem</h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reviews.map((rev, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-slate-50 relative"
            >
              <div className="flex text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-slate-600 italic mb-6">"{rev.text}"</p>
              <div>
                <div className="font-bold text-slate-900">{rev.name}</div>
                <div className="text-xs text-primary font-medium">{rev.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section className="bg-secondary">
      <div className="section-padding text-center text-white">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">Agende sua consulta agora mesmo</h2>
        <p className="text-xl mb-10 text-white/90 max-w-2xl mx-auto">
          Não deixe sua saúde para depois. Temos horários flexíveis e atendimento imediato via WhatsApp.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="https://api.whatsapp.com/send?phone=5551990026595&text=" target="_blank" rel="noreferrer" className="bg-primary text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-primary/90 transition-colors shadow-xl flex items-center justify-center gap-2">
            <MessageCircle size={24} />
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contato" className="bg-slate-900 text-white">
      <div className="section-padding">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-secondary font-bold text-sm uppercase tracking-widest mb-4">Contato</h2>
          <h3 className="text-4xl font-bold mb-10">Estamos prontos para te atender</h3>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-secondary">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Endereço</h4>
                  <p className="text-white/60">Av. Rubem Berta, 1630 - Centro<br />Tramandaí - RS, 95590-000</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-secondary">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Telefone / WhatsApp</h4>
                  <p className="text-white/60">(51) 99002-6595</p>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-secondary">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Horário de Atendimento</h4>
                  <p className="text-white/60">Segunda a Sexta: 08:00 às 19:00<br />Sábado: 08:00 às 12:00</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-secondary">
                  <Instagram size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Redes Sociais</h4>
                  <div className="flex gap-4 mt-2">
                    <a 
                      href="https://www.instagram.com/clinica.saudeebemestar?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
                      target="_blank"
                      rel="noreferrer"
                      className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary transition-colors"
                    >
                      <span className="sr-only">Instagram</span>
                      <Instagram size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-8 text-center text-white/40 text-sm">
        <p>&copy; {new Date().getFullYear()} <span className="notranslate">Clínica Saúde e Bem-Estar Tramandaí</span>. Todos os direitos reservados.</p>
      </div>
    </section>
  );
};

const WhatsAppButton = () => {
  return (
    <motion.a 
      href="https://api.whatsapp.com/send?phone=5551990026595&text="
      target="_blank"
      rel="noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl cursor-pointer"
    >
      <MessageCircle size={32} fill="currentColor" />
    </motion.a>
  );
};

export default function App() {
  return (
    <div className="antialiased">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Specialties />
        <Differentials />
        <Services />
        <Testimonials />
        <CTA />
        <Contact />
      </main>
      <WhatsAppButton />
    </div>
  );
}
