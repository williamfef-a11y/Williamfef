import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  CheckCircle, 
  Play, 
  FileText, 
  Users, 
  BookOpen, 
  Activity, 
  ChevronRight, 
  AlertTriangle,
  Award,
  ArrowRight
} from 'lucide-react';

// Link Constants
const GOOGLE_FORM_URL = "https://forms.gle/ZypjgmmuRfBJKJvs6";
const GREENN_PAYMENT_URL = "https://payfast.greenn.com.br/147033";

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-brand-black text-white selection:bg-brand-green selection:text-brand-black">
      <NavBar />
      <Hero />
      <ProblemSection />
      <SolutionSection />
      <InstructorSection />
      <Modules />
      <Bonuses />
      <EventDetails />
      <Pricing />
      <Footer />
      <StickyCTA />
    </div>
  );
};

// --- Components ---

const NavBar: React.FC = () => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-brand-black/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <Activity className="h-6 w-6 text-brand-green" />
            <span className="font-bold text-lg tracking-tight">Knee<span className="text-brand-green">Expert</span></span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#sobre" className="text-sm font-medium hover:text-brand-green transition-colors">O Método</a>
            <a href="#mentor" className="text-sm font-medium hover:text-brand-green transition-colors">O Mentor</a>
            <a href="#bonus" className="text-sm font-medium hover:text-brand-green transition-colors">Bônus</a>
            <a href="#inscricao" className="bg-brand-green text-brand-black px-4 py-2 rounded-full text-sm font-bold hover:bg-brand-lightGreen transition-all transform hover:scale-105">
              Inscrever-se
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-brand-green/20 rounded-full blur-[120px] -z-10 opacity-30 animate-pulse"></div>
      
      <div className="max-w-4xl mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-darkGreen/30 border border-brand-green/30 text-brand-lightGreen text-xs font-semibold uppercase tracking-wider mb-6">
          <span className="w-2 h-2 rounded-full bg-brand-green animate-ping"></span>
          Inscrições Abertas
        </div>
        
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
          Domine a Avaliação e Prescrição para <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-brand-lightGreen">Dores no Joelho</span>
        </h1>
        
        <p className="text-lg md:text-xl text-zinc-400 mb-8 max-w-2xl mx-auto leading-relaxed">
          A solução definitiva para você deixar de "chutar" tratamentos e começar a resolver a raiz do problema com precisão científica.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a 
            href={GREENN_PAYMENT_URL} 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 bg-brand-green hover:bg-brand-lightGreen text-brand-black font-bold text-lg rounded-xl shadow-lg shadow-brand-green/20 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2"
          >
            Quero Transformar Minha Carreira
            <ArrowRight className="w-5 h-5" />
          </a>
          <a 
            href={GOOGLE_FORM_URL} 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 bg-transparent border border-white/20 hover:border-brand-green hover:text-brand-green text-white font-semibold text-lg rounded-xl transition-all"
          >
            Preencher Ficha de Inscrição
          </a>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-zinc-400">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-brand-green" />
            07 de Dezembro de 2025
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-brand-green" />
            08h às 13h (Ao Vivo)
          </div>
        </div>
      </div>
    </section>
  );
};

const ProblemSection: React.FC = () => {
  return (
    <section className="py-20 bg-brand-darkGray border-y border-white/5">
      <div className="max-w-5xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block p-3 rounded-lg bg-red-500/10 border border-red-500/20">
              <AlertTriangle className="w-8 h-8 text-red-500" />
            </div>
            <h2 className="text-3xl font-bold">Você se sente inseguro ao tratar um joelho dolorido?</h2>
            <p className="text-zinc-400 text-lg leading-relaxed">
              Eu sei o quanto é frustrante sentir que está apenas tratando sintomas, sem entender a profundidade real do problema. Tentar "adivinhar" o exercício certo ou seguir protocolos genéricos não traz resultados e pode custar a confiança do seu cliente.
            </p>
            <p className="text-zinc-300 font-medium">
              Se a sua busca por uma abordagem verdadeiramente científica parece uma jornada sem fim, isso acaba hoje.
            </p>
          </div>
          <div className="bg-brand-black p-8 rounded-2xl border border-white/10 shadow-2xl relative">
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-brand-green/10 rounded-full blur-xl"></div>
            <ul className="space-y-4">
              {[
                "Dificuldade em interpretar exames de imagem",
                "Insegurança na prescrição de exercícios",
                "Resultados lentos ou inexistentes",
                "Medo de piorar a lesão do cliente"
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-red-500/20 flex items-center justify-center shrink-0">
                    <span className="text-red-500 text-xs font-bold">X</span>
                  </div>
                  <span className="text-zinc-300">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

const SolutionSection: React.FC = () => {
  return (
    <section id="sobre" className="py-24 bg-brand-black relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <h2 className="text-3xl md:text-5xl font-bold mb-8">
          Não é apenas um curso. <br />
          É a <span className="text-brand-green">Solução Final</span>.
        </h2>
        <p className="text-xl text-zinc-300 mb-12 leading-relaxed">
          Mergulhei por anos nas nuances biomecânicas, interpretação de laudos e nas evidências mais recentes para construir um método que transforma.
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-8 relative z-10">
        <FeatureCard 
          icon={<Activity className="w-8 h-8 text-brand-green" />}
          title="Avaliação Funcional"
          description="Domine a avaliação direcionada às dores e lesões, identificando a raiz do problema rapidamente."
        />
        <FeatureCard 
          icon={<BookOpen className="w-8 h-8 text-brand-green" />}
          title="Exames de Imagem"
          description="Decifre exames como um verdadeiro especialista, utilizando-os para guiar sua conduta."
        />
        <FeatureCard 
          icon={<Award className="w-8 h-8 text-brand-green" />}
          title="Prescrição Cirúrgica"
          description="Prescreva estabilidade, mobilidade e propriocepção com precisão absoluta."
        />
      </div>
    </section>
  );
};

const InstructorSection: React.FC = () => {
  return (
    <section id="mentor" className="py-24 bg-brand-darkGray relative">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        {/* Image Column */}
        <div className="relative group order-2 md:order-1">
            <div className="absolute inset-0 bg-brand-green/20 rounded-2xl transform rotate-3 transition-transform group-hover:rotate-2 duration-500"></div>
            <img 
                src="./instructor.png" 
                alt="Especialista em Joelho" 
                className="relative rounded-2xl shadow-2xl w-full object-cover aspect-[4/5] filter brightness-105 contrast-110 grayscale-[10%] group-hover:grayscale-0 transition-all duration-500"
            />
            {/* Badge */}
            <div className="absolute -bottom-6 -right-6 bg-brand-black p-4 rounded-xl border border-brand-green/30 shadow-xl z-20">
                <div className="flex items-center gap-3">
                    <div className="bg-brand-green/10 p-2 rounded-lg">
                      <Award className="w-8 h-8 text-brand-green" />
                    </div>
                    <div>
                        <p className="text-xs text-zinc-400 uppercase tracking-wider">Experiência</p>
                        <p className="font-bold text-white text-lg">Comprovada</p>
                    </div>
                </div>
            </div>
        </div>
        
        {/* Text Column */}
        <div className="space-y-8 order-1 md:order-2">
            <div className="space-y-2">
              <h4 className="text-brand-green font-semibold tracking-wider uppercase text-sm">Quem será seu mentor?</h4>
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                  Muito prazer, sou <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-brand-lightGreen">Especialista em Joelhos</span>
              </h2>
            </div>
            
            <div className="space-y-6 text-zinc-300 text-lg leading-relaxed">
                <div>
                  <p className="mb-2">
                    <strong>Doutor em Educação Física pela UCB-DF.</strong>
                  </p>
                  <p>
                    É professor contratado da SOBRESP como coordenador e professor para pós-graduação em Treinamento Funcional Resistido. Tem experiência na área de Educação Física atuando principalmente nos seguintes temas: Treinamento Funcional, Treinamento Resistido, Medidas e Avaliação, Biomecânica, Fisiologia do Exercício e Cinesiologia.
                  </p>
                  <a href="http://buscatextual.cnpq.br/buscatextual/visualizacv.do?id=K4718317E4" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-brand-green hover:underline mt-2">
                    Acessar Currículo Lattes <ArrowRight className="w-3 h-3" />
                  </a>
                </div>

                <div className="border-l-4 border-brand-green pl-4 bg-white/5 p-4 rounded-r-lg">
                   <p className="text-white font-semibold mb-1">Alta Performance</p>
                   <p className="text-sm">
                     Faixa preta 2º Dan em Kickboxing pela CBKB – WAKO. Foi 8 vezes campeão goiano, tri-campeão brasileiro, campeão sul-americano, vice-campeão pan-americano e 2 vezes campeão do desafio Brasil x Itália.
                   </p>
                </div>

                <div>
                  <p className="mb-2 font-semibold text-white">Consultoria e Palestras</p>
                  <p className="text-base">
                    Consultor de academias no desenvolvimento de metodologia própria e reorganização técnica. Atua na capacitação de profissionais e palestras técnicas e motivacionais para personal trainers e empresas.
                  </p>
                </div>
            </div>
            
            <div className="pt-2">
                <a href="#inscricao" className="inline-flex items-center gap-2 text-brand-green font-bold hover:text-brand-lightGreen transition-colors group">
                    Garantir minha vaga no curso
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
            </div>
        </div>
      </div>
    </section>
  );
};

const Modules: React.FC = () => {
  return (
    <section className="py-20 bg-brand-black border-t border-white/5">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-16">O que você vai dominar</h2>
        <div className="space-y-6">
          <ModuleItem 
            number="01" 
            title="Biomecânica Aplicada" 
            desc="Entenda as forças que atuam no joelho e como elas geram lesões." 
          />
          <ModuleItem 
            number="02" 
            title="Técnicas Avançadas" 
            desc="Saiba exatamente quando e como aplicar liberação miofascial e kinesiotape." 
          />
          <ModuleItem 
            number="03" 
            title="Raciocínio Clínico" 
            desc="Conecte a avaliação à prescrição para não apenas tratar o sintoma, mas resolver a causa." 
          />
        </div>
      </div>
    </section>
  );
};

const Bonuses: React.FC = () => {
  return (
    <section id="bonus" className="py-24 bg-brand-green text-brand-black">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold mb-4">Bônus Exclusivos</h2>
          <p className="text-brand-darkGreen font-semibold text-lg">
            Ferramentas pensadas para sua evolução contínua
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <BonusCard 
            icon={<Play className="w-6 h-6" />}
            title="Gravação Vitalícia"
            desc="Acesso ilimitado para rever o conteúdo sempre que precisar."
          />
          <BonusCard 
            icon={<FileText className="w-6 h-6" />}
            title="Artigos Científicos"
            desc="Material de apoio com as referências mais atuais."
          />
          <BonusCard 
            icon={<BookOpen className="w-6 h-6" />}
            title="Slides em PDF"
            desc="Material didático completo para consulta rápida."
          />
          <BonusCard 
            icon={<Users className="w-6 h-6" />}
            title="Grupo Exclusivo"
            desc="30 dias GRÁTIS na 'Clínica do Movimento' para networking e suporte."
            highlight
          />
        </div>
      </div>
    </section>
  );
};

const EventDetails: React.FC = () => {
  return (
    <section className="py-20 bg-brand-black">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-brand-darkGray rounded-3xl p-8 md:p-12 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white">Detalhes do Evento</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-zinc-300">
                <Calendar className="text-brand-green" />
                <span>07 de Dezembro de 2025</span>
              </div>
              <div className="flex items-center gap-3 text-zinc-300">
                <Clock className="text-brand-green" />
                <span>08h às 13h (Horário de Brasília)</span>
              </div>
              <div className="flex items-center gap-3 text-zinc-300">
                <Users className="text-brand-green" />
                <span>100% Online e Ao Vivo</span>
              </div>
            </div>
          </div>
          <div className="w-full md:w-px h-px md:h-32 bg-white/10"></div>
          <div className="text-center md:text-left">
            <p className="text-sm text-zinc-400 uppercase tracking-widest mb-2">Investimento</p>
            <div className="flex items-end gap-2 justify-center md:justify-start">
               <span className="text-4xl font-bold text-white">R$ 200</span>
               <span className="text-xl text-zinc-400 mb-1">,00</span>
            </div>
            <p className="text-brand-green text-sm font-medium mt-2">ou 12x de R$ 20,00</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const Pricing: React.FC = () => {
  return (
    <section id="inscricao" className="py-20 bg-gradient-to-b from-brand-black to-brand-darkGray border-t border-white/5">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-8">
          Transforme sua prática clínica agora
        </h2>
        <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-brand-green/30 shadow-[0_0_50px_rgba(16,185,129,0.15)]">
          <p className="text-zinc-300 mb-6">
            Você terá acesso ao método completo, todos os bônus e o suporte necessário para se tornar referência em joelhos.
          </p>
          
          <a 
            href={GREENN_PAYMENT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full py-5 bg-brand-green hover:bg-brand-lightGreen text-brand-black font-extrabold text-xl rounded-xl transition-all transform hover:scale-[1.02] shadow-xl mb-4"
          >
            GARANTIR MINHA VAGA AGORA
          </a>
          
          <div className="flex items-center justify-center gap-2 text-sm text-zinc-500 mb-6">
            <CheckCircle className="w-4 h-4" /> Pagamento Seguro via Greenn
          </div>

          <div className="pt-6 border-t border-white/10">
            <p className="text-sm text-zinc-400 mb-3">Prefere preencher a ficha de inscrição primeiro?</p>
            <a 
              href={GOOGLE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-green hover:text-brand-lightGreen text-sm font-semibold underline decoration-2 underline-offset-4"
            >
              Acessar Formulário de Inscrição Google Forms
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="py-8 bg-brand-black border-t border-white/5 text-center text-zinc-500 text-sm">
      <p>&copy; {new Date().getFullYear()} Clínica do Movimento. Todos os direitos reservados.</p>
    </footer>
  );
};

const StickyCTA: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 600) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full bg-brand-black/90 backdrop-blur-lg border-t border-brand-green/20 p-4 z-40 animate-slideUp">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="hidden sm:block text-white">
          <p className="font-bold">Avaliação e Prescrição para Joelho</p>
          <p className="text-xs text-brand-green">Vagas Limitadas</p>
        </div>
        <a 
          href={GREENN_PAYMENT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto px-8 py-3 bg-brand-green hover:bg-brand-lightGreen text-brand-black font-bold rounded-lg transition-colors text-center shadow-lg shadow-brand-green/20"
        >
          Inscrever-se por R$ 200,00
        </a>
      </div>
    </div>
  );
};

// --- Sub Components ---

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="bg-brand-darkGray p-8 rounded-2xl border border-white/5 hover:border-brand-green/50 transition-colors group">
    <div className="mb-6 bg-brand-black w-16 h-16 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-3 text-white">{title}</h3>
    <p className="text-zinc-400 leading-relaxed">
      {description}
    </p>
  </div>
);

const ModuleItem: React.FC<{ number: string; title: string; desc: string }> = ({ number, title, desc }) => (
  <div className="flex flex-col md:flex-row gap-6 p-6 rounded-2xl bg-brand-black border border-white/5 hover:bg-white/[0.02] transition-colors">
    <div className="text-5xl font-black text-brand-green/20 md:w-24 text-center md:text-left">
      {number}
    </div>
    <div>
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-zinc-400">{desc}</p>
    </div>
  </div>
);

const BonusCard: React.FC<{ icon: React.ReactNode; title: string; desc: string; highlight?: boolean }> = ({ icon, title, desc, highlight }) => (
  <div className={`p-6 rounded-xl border ${highlight ? 'bg-brand-black border-brand-black text-white' : 'bg-brand-darkGreen border-transparent text-white'} shadow-lg`}>
    <div className={`mb-4 ${highlight ? 'text-brand-green' : 'text-brand-lightGreen'}`}>
      {icon}
    </div>
    <h4 className="font-bold text-lg mb-2">{title}</h4>
    <p className={`text-sm ${highlight ? 'text-zinc-400' : 'text-brand-lightGreen'}`}>
      {desc}
    </p>
  </div>
);

export default App;