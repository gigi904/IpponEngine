/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import JSZip from 'jszip';
import { 
  Users, 
  Trophy, 
  Activity, 
  Download, 
  Info, 
  ChevronRight, 
  Award, 
  ShieldCheck, 
  Github,
  Cpu,
  UserPlus,
  Layers,
  ArrowRight,
  Menu,
  X,
  Target,
  FileCode,
  Package
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Types
type Page = 'home' | 'rules' | 'organizations' | 'download' | 'contact';

// Header Implementation
const Navbar = ({ currentPage, setPage }: { currentPage: Page, setPage: (p: Page) => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'rules', label: 'Regolamento' },
    { id: 'organizations', label: 'Per ASD e Coach' },
    { id: 'download', label: 'Download' },
    { id: 'contact', label: 'Contatti' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-black/80 backdrop-blur-md border-b border-white/10' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer group" 
          onClick={() => setPage('home')}
          id="navbar-logo"
        >
          <div className="w-10 h-10 bg-red-600 rounded-sm flex items-center justify-center rotate-45 group-hover:rotate-0 transition-transform duration-300">
            <Trophy className="-rotate-45 group-hover:rotate-0 transition-transform duration-300 text-white" size={20} />
          </div>
          <span className="text-xl font-bold tracking-tighter text-white">
            IPPON<span className="text-red-600 font-mono italic">ENGINE</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setPage(item.id as Page)}
              className={`text-sm font-medium tracking-tight hover:text-red-600 transition-colors ${currentPage === item.id ? 'text-red-600' : 'text-gray-400'}`}
              id={`nav-item-${item.id}`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Mobile menu toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 left-0 right-0 bg-black border-b border-white/10 p-6 flex flex-col gap-4 md:hidden"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setPage(item.id as Page);
                  setIsMobileMenuOpen(false);
                }}
                className={`text-lg font-medium text-left ${currentPage === item.id ? 'text-red-600' : 'text-gray-400'}`}
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// --- PAGES ---

interface PageProps {
  setPage: (p: Page) => void;
}

const HomePage: React.FC<PageProps> = ({ setPage }) => {
  return (
    <div className="pt-32">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 mb-32 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-600/10 border border-red-600/20 rounded-full mb-6">
            <ShieldCheck className="text-red-600" size={14} />
            <span className="text-[10px] uppercase tracking-widest font-bold text-red-600">IJF Official Ruleset v2026</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-white leading-[0.9] mb-8 tracking-tighter">
            L'Evoluzione del <br />
            <span className="text-red-600 italic">Tournament Management</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-xl mb-10 leading-relaxed font-light">
            IpponEngine è il software definitivo per la gestione integrale dei tornei di Judo. 
            Registrazione atleti, creazione gironi equi e simulazione match in un unico ecosistema digitale. 
            Creato da Luigi Romanzi e Nicolò Broglia per il futuro del Tatami.
          </p>
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => setPage('download')}
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-sm font-bold flex items-center gap-2 transition-all group"
              id="hero-cta-download"
            >
              Provalo Ora <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => setPage('rules')}
              className="border border-white/20 hover:bg-white/10 text-white px-8 py-4 rounded-sm font-bold transition-all"
              id="hero-cta-rules"
            >
              Principi del Judo
            </button>
          </div>
        </motion.div>

        <motion.div 
          className="relative hidden lg:block"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="aspect-square bg-gradient-to-br from-red-600/20 to-transparent rounded-full blur-3xl absolute -inset-10 opacity-50"></div>
          <div className="relative bg-zinc-950 border border-white/10 p-8 rounded-lg shadow-2xl backdrop-blur-xl">
             <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/5">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-red-600 rounded flex items-center justify-center text-white font-bold">IE</div>
                  <div>
                    <h3 className="text-white font-bold tracking-tight">IpponEngine v1.0</h3>
                    <p className="text-xs text-gray-500 font-mono">Running Local simulation...</p>
                  </div>
                </div>
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                </div>
             </div>
             
             <div className="space-y-4 font-mono text-[11px]">
                <div className="flex justify-between items-center bg-white/5 p-3 rounded">
                  <span className="text-gray-400">ATLETA: L. Romanzi</span>
                  <span className="text-red-500">IPPON</span>
                </div>
                <div className="flex justify-between items-center bg-white/2 p-3 rounded">
                  <span className="text-gray-400">ATLETA: N. Broglia</span>
                  <span className="text-gray-500">0pts</span>
                </div>
                <div className="pt-4 pb-2 text-[10px] text-gray-600 border-t border-white/5 uppercase font-bold tracking-widest">Pool Stats</div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 p-3 rounded">
                    <div className="text-gray-500 text-[9px] mb-1">CATEGORIA</div>
                    <div className="text-white">Senior -81kg</div>
                  </div>
                  <div className="bg-white/5 p-3 rounded">
                    <div className="text-gray-500 text-[9px] mb-1">MATCH STATUS</div>
                    <div className="text-emerald-500 font-bold uppercase">Finalized</div>
                  </div>
                </div>
             </div>
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="bg-zinc-950 py-32 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-20 text-center">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tighter italic">Basta carta e penna.</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Abbiamo digitalizzato l'intera gestione del torneo per eliminare errori e accelerare i tempi organizzativi.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<UserPlus className="text-red-600" />}
              title="Registrazione Atleti"
              description="Salva in modo sicuro i dati di chi partecipa: nome, peso, età. Un database pronto per ogni competizione."
            />
            <FeatureCard 
              icon={<Layers className="text-red-600" />}
              title="Gironi Intelligenti"
              description="Divide i partecipanti in gruppi equi (Pool) calcolando età e peso. Niente più squilibri pericolosi."
            />
            <FeatureCard 
              icon={<Cpu className="text-red-600" />}
              title="Simulazione Match"
              description="Calcola chi vince seguendo le regole ufficiali IJF, sia in piedi che a terra, con algoritmi avanzati."
            />
          </div>
        </div>
      </section>

      {/* Technical Insight */}
      <section className="max-w-7xl mx-auto px-6 py-32">
        <div className="bg-zinc-900 border border-white/10 rounded-2xl p-8 md:p-12 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2"></div>
          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <span className="font-mono text-red-600 text-xs font-bold uppercase tracking-widest block mb-4">Sotto il Cofano (Java)</span>
              <h2 className="text-4xl font-black text-white mb-6 tracking-tighter">Architettura Software per Progetti di Classe</h2>
              <p className="text-gray-400 mb-8 leading-relaxed">
                Il progetto implementa concetti avanzati di programmazione a oggetti (OOP) richiesti per la valutazione del 13 Aprile.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="mt-1.5 w-1.5 h-1.5 bg-red-600 rounded-full"></div>
                  <div>
                    <span className="text-white font-bold block">Classi e Sottoclassi</span>
                    <span className="text-gray-500 text-sm">Base Atleta con specializzazioni Senior e Cadetto per tempi di gara dinamici.</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1.5 w-1.5 h-1.5 bg-red-600 rounded-full"></div>
                  <div>
                    <span className="text-white font-bold block">Array e Liste</span>
                    <span className="text-gray-500 text-sm">Gestione dinamica degli elenchi digitali per sorteggi e rimescolamenti automatici.</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1.5 w-1.5 h-1.5 bg-red-600 rounded-full"></div>
                  <div>
                    <span className="text-white font-bold block">Algoritmi di Scoring</span>
                    <span className="text-gray-500 text-sm">Estrazione casuale ponderata dei punteggi per simulare l'incertezza del tatami.</span>
                  </div>
                </li>
              </ul>
            </div>
            <div className="bg-black/50 rounded-xl p-6 font-mono text-sm border border-white/5 text-gray-500">
              <div className="flex gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-gray-700"></div>
                <div className="w-3 h-3 rounded-full bg-gray-700"></div>
              </div>
              <div className="text-emerald-400">// Java implementation preview</div>
              <div className="mt-2 text-blue-400">public class <span className="text-white">Atleta</span> &#123;</div>
              <div className="pl-4">private String name;</div>
              <div className="pl-4">private double weight;</div>
              <div className="pl-4">private int age;</div>
              <div className="pl-4 mt-2 text-gray-600">// Method to simulate match</div>
              <div className="pl-4 text-blue-400">public void <span className="text-white">combatti</span>() &#123; ... &#125;</div>
              <div className="text-blue-400">&#125;</div>
              <div className="mt-4 text-blue-400">public class <span className="text-white">Cadetto</span> extends <span className="text-white">Atleta</span> &#123;</div>
              <div className="pl-4 text-gray-600">// Specific cadet rules</div>
              <div className="text-blue-400">&#125;</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const RulesPage: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="pt-32 pb-32 max-w-7xl mx-auto px-6"
    >
      <div className="flex flex-col md:flex-row gap-12 items-end mb-20 border-b border-white/10 pb-12">
        <div className="flex-1">
          <h1 className="text-6xl font-black text-white tracking-tighter mb-4 italic uppercase">I Principi del Judo</h1>
          <p className="text-gray-400 text-lg max-w-2xl leading-relaxed">
            Il regolamento di IpponEngine è basato sugli standard ufficiali della <span className="text-white font-bold">International Judo Federation (IJF)</span>. 
            Aggiornato e pronto per la gara moderna.
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg flex flex-col items-center gap-2">
            <Target className="text-blue-900" size={48} strokeWidth={3} />
            <span className="text-black font-black font-sans text-xl leading-none">IJF</span>
            <span className="text-gray-400 text-[8px] uppercase tracking-tighter">Official Standards</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <RuleCard 
          title="Ippon" 
          value="Punto Totale" 
          desc="Il 'K.O.' del Judo. Se lo fai, l'incontro finisce subito. Può essere ottenuto per proiezione perfetta o bloccaggio a terra per 20 secondi."
          accent="bg-red-600"
        />
        <RuleCard 
          title="Waza-ari" 
          value="Mezzo Punto" 
          desc="Due Waza-ari sommati formano un Ippon automatico. Viene assegnato per proiezioni non perfette o bloccaggi da 10-19 secondi."
          accent="bg-amber-500"
        />
        <RuleCard 
          title="Shido" 
          value="Fallo" 
          desc="Cartellino giallo per falli tecnici. Al terzo Shido, l'atleta viene squalificato (Hansoku-make)."
          accent="bg-zinc-700"
        />
        <RuleCard 
          title="Ne-Waza" 
          value="Lotta a terra" 
          desc="Se blocchi l'avversario a terra o costringi alla resa (battuta della mano) con strangolamento o leva, vinci immediatamente."
          accent="bg-indigo-600"
        />
      </div>

      <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-8">
           <h3 className="text-3xl font-black text-white italic">Categorie e Pesi</h3>
           <p className="text-gray-400">IpponEngine garantisce la sicurezza dividendo i partecipanti secondo le fasce IJF:</p>
           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-zinc-900 border border-white/5 p-6 rounded-xl">
                 <h4 className="text-white font-bold mb-2">Cadetti (U18)</h4>
                 <p className="text-sm text-gray-500">Tempi di gara ridotti e tecniche di leva limitate per la salvaguardia degli atleti.</p>
              </div>
              <div className="bg-zinc-900 border border-white/5 p-6 rounded-xl">
                 <h4 className="text-white font-bold mb-2">Senior</h4>
                 <p className="text-sm text-gray-500">Regolamento standard completo IJF applicato a tutte le categorie di peso olimpiche.</p>
              </div>
           </div>
        </div>
        <div className="relative rounded-2xl overflow-hidden group">
          <img 
            src="https://images.unsplash.com/photo-1549444464-929007e0e7a2?auto=format&fit=crop&q=80&w=1000" 
            alt="Judo Match" 
            className="w-full h-80 object-cover opacity-50 group-hover:scale-110 transition-transform duration-700" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent flex items-end p-8">
             <div className="flex items-center gap-4">
                <div className="px-3 py-1 bg-white text-black font-bold text-xs">OFFICIAL IJF</div>
                <span className="text-white font-bold tracking-tight">Regolamento Aggiornato 2026</span>
             </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const DownloadPage: React.FC = () => {
  const javaFiles = [
    { name: 'Main.java', path: '/java/Main.java' },
    { name: 'Atleta.java', path: '/java/Atleta.java' },
    { name: 'Combattente.java', path: '/java/Combattente.java' },
    { name: 'Esordiente.java', path: '/java/Esordiente.java' },
    { name: 'Cadetto.java', path: '/java/Cadetto.java' },
    { name: 'Junior.java', path: '/java/Junior.java' },
    { name: 'Senior.java', path: '/java/Senior.java' },
    { name: 'Pool.java', path: '/java/Pool.java' },
    { name: 'Match.java', path: '/java/Match.java' },
  ];

  const downloadAll = async () => {
    try {
      const zip = new JSZip();
      const folder = zip.folder("IpponEngine_Src");
      
      for (const file of javaFiles) {
        const response = await window.fetch(file.path);
        const text = await response.text();
        folder?.file(file.name, text);
      }
      
      const content = await zip.generateAsync({ type: "blob" });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(content);
      link.download = "IpponEngine_SourceCode.zip";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(link.href);
    } catch (error) {
      console.error("Error creating zip:", error);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      className="pt-32 pb-32 max-w-5xl mx-auto px-6"
    >
      <div className="text-center mb-16">
        <div className="w-20 h-20 bg-red-600 rounded-3xl mx-auto mb-8 flex items-center justify-center rotate-12 shadow-lg shadow-red-600/20">
          <Download className="text-white" size={40} />
        </div>
        <h1 className="text-5xl md:text-7xl font-black text-white mb-6 uppercase italic tracking-tighter">Download Center</h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Scarica la build pronta all'uso o esplora il codice sorgente Java del progetto.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        <div className="bg-zinc-900 border border-white/10 p-10 rounded-2xl flex flex-col items-center hover:border-red-600/50 transition-all cursor-pointer group hover:bg-zinc-900/80" onClick={downloadAll}>
           <div className="w-16 h-16 bg-red-600/10 rounded-full flex items-center justify-center mb-6 text-red-500 group-hover:scale-110 transition-transform">
             <Package size={32} />
           </div>
           <h3 className="text-2xl font-bold text-white mb-2">Source Code (.zip)</h3>
           <p className="text-gray-500 mb-8 text-sm text-center">Scarica tutte le classi Java in un unico archivio compresso.</p>
           <button className="w-full bg-red-600 text-white font-black py-4 rounded hover:bg-red-700 transition-colors shadow-lg shadow-red-600/10 active:scale-95">Download Sorgenti .zip</button>
        </div>
        <div 
          className="bg-zinc-900 border border-white/10 p-10 rounded-2xl flex flex-col items-center hover:border-red-600/50 transition-all cursor-pointer group hover:bg-zinc-900/80"
          onClick={() => window.open("https://github.com/luigiromanzi/IpponEngine", "_blank")}
        >
           <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-6 text-gray-400 group-hover:scale-110 transition-transform">
             <Github size={32} />
           </div>
           <h3 className="text-2xl font-bold text-white mb-2">Repository Online</h3>
           <p className="text-gray-500 mb-8 text-sm text-center">Visualizza il progetto su GitHub per storico commmit e documentazione.</p>
           <button className="w-full border border-white/20 text-white font-black py-4 rounded hover:bg-white/10 transition-colors active:scale-95 text-center">
            GitHub Repository
           </button>
        </div>
      </div>

      <div className="bg-zinc-900 border border-white/5 p-8 rounded-2xl">
        <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
          <FileCode className="text-red-600" size={24} />
          Singoli File Sorgenti (.java)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {javaFiles.map((file) => (
            <a 
              key={file.name}
              href={file.path}
              download={file.name}
              className="flex items-center justify-between p-4 bg-black/40 border border-white/5 rounded-lg hover:border-red-600/30 hover:bg-black transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="text-[10px] bg-zinc-800 text-zinc-400 py-0.5 px-2 rounded font-mono group-hover:bg-red-600/20 group-hover:text-red-500 transition-colors">JAVA</div>
                <span className="text-sm font-medium text-gray-300 group-hover:text-white">{file.name}</span>
              </div>
              <Download size={14} className="text-gray-600 group-hover:text-red-500" />
            </a>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const OrganizationsPage: React.FC<PageProps> = ({ setPage }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="pt-32 pb-32 max-w-7xl mx-auto px-6"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
        <div>
          <span className="text-red-600 font-bold uppercase tracking-widest text-xs mb-4 block">Soluzioni Professionali</span>
          <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-8 italic uppercase leading-[0.95]">Digitalizza la tua Palestra</h1>
          <p className="text-xl text-gray-400 mb-10 leading-relaxed">
            Sei un'associazione sportiva o un organizzatore di eventi? IpponEngine è nato per risolvere i problemi logistici che rallentano le gare di Judo.
          </p>
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-red-600/10 rounded-full flex items-center justify-center shrink-0">
                <ShieldCheck className="text-red-600" size={24} />
              </div>
              <div>
                <h4 className="text-white font-bold text-lg mb-1">Zero Errori Manuali</h4>
                <p className="text-gray-500 text-sm italic leading-relaxed">Dimentica i fogli volanti e le cancellature. Il sistema convalida automaticamente pesi e categorie.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-red-600/10 rounded-full flex items-center justify-center shrink-0">
                <Users size={24} />
              </div>
              <div>
                <h4 className="text-white font-bold text-lg mb-1">Gestione Atleti Semplificata</h4>
                <p className="text-gray-500 text-sm italic leading-relaxed">Importa decine di atleti in pochi secondi e genera i sorteggi istantaneamente.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-zinc-900 border border-white/10 rounded-3xl p-4 aspect-square md:aspect-auto overflow-hidden relative group">
           <img 
            src="https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=1000" 
            alt="Judo Class" 
            className="w-full h-full object-cover rounded-2xl opacity-60 group-hover:scale-105 transition-transform duration-700"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent p-12 flex flex-col justify-end">
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/10 max-w-sm">
                <p className="text-white font-medium italic mb-2">"Indispensabile per chi vuole organizzare piccole gare sociali senza lo stress della carta."</p>
                <span className="text-red-500 font-bold text-xs uppercase tracking-widest">Team IpponEngine</span>
              </div>
           </div>
        </div>
      </div>
      
      <div className="text-center bg-red-600 py-20 px-6 rounded-3xl">
        <h2 className="text-4xl md:text-5xl font-black text-white mb-6 uppercase italic tracking-tighter">Vuoi una versione personalizzata?</h2>
        <p className="text-white/80 max-w-2xl mx-auto mb-10 text-lg">Offriamo supporto per l'integrazione di logo della palestra e categorie di peso specifiche per tornei amatoriali.</p>
        <button 
          onClick={() => setPage('contact')}
          className="bg-black text-white px-10 py-5 rounded-sm font-black uppercase text-sm tracking-widest hover:scale-105 transition-all shadow-2xl"
        >
          Contattaci per i dettagli
        </button>
      </div>
    </motion.div>
  );
};

const ContactPage: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }} 
      animate={{ opacity: 1, scale: 1 }} 
      className="pt-32 pb-32 max-w-4xl mx-auto px-6"
    >
      <div className="text-center mb-20">
        <h1 className="text-6xl md:text-8xl font-black text-white mb-6 uppercase italic tracking-tighter">Contattaci</h1>
        <p className="text-xl text-gray-400">Hai domande sul progetto o vuoi collaborare? Siamo qui per te.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-12">
          <div>
            <h3 className="text-red-600 font-black text-2xl uppercase italic mb-6 tracking-tight">Info Sviluppatori</h3>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center border border-white/5">
                   <Target className="text-white" size={20} />
                 </div>
                 <div>
                   <div className="text-white font-bold">Luigi Romanzi</div>
                   <div className="text-gray-500 text-sm">Lead Developer</div>
                 </div>
              </div>
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center border border-white/5">
                   <Target className="text-white" size={20} />
                 </div>
                 <div>
                   <div className="text-white font-bold">Nicolò Broglia</div>
                   <div className="text-gray-500 text-sm">System Architect</div>
                 </div>
              </div>
            </div>
          </div>

          <div>
             <h3 className="text-white font-bold text-lg mb-4">Location</h3>
             <p className="text-gray-500 italic">Istituto Tecnico Superiore - Progetto del 13 Aprile</p>
          </div>
        </div>

        <form 
          className="bg-zinc-900 p-8 rounded-2xl border border-white/5 space-y-6"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Messaggio inviato correttamente! Ti risponderemo presto.");
          }}
        >
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 block">Nome</label>
            <input type="text" className="w-full bg-black border border-white/10 rounded p-4 text-white focus:border-red-600 outline-none transition-colors" placeholder="Il tuo nome" />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 block">Email</label>
            <input type="email" className="w-full bg-black border border-white/10 rounded p-4 text-white focus:border-red-600 outline-none transition-colors" placeholder="tua@email.com" />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 block">Messaggio</label>
            <textarea className="w-full bg-black border border-white/10 rounded p-4 text-white focus:border-red-600 outline-none transition-colors min-h-[150px]" placeholder="Come possiamo aiutarti?"></textarea>
          </div>
          <button type="submit" className="w-full bg-red-600 py-4 font-black uppercase text-sm tracking-widest hover:bg-red-700 transition-colors">Invia Messaggio</button>
        </form>
      </div>
    </motion.div>
  );
};

// --- Shared Components ---

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <div className="bg-zinc-900/50 border border-white/5 p-8 rounded-2xl hover:bg-zinc-900 transition-all hover:-translate-y-1">
    <div className="mb-6">{icon}</div>
    <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{title}</h3>
    <p className="text-gray-500 leading-relaxed text-sm">{description}</p>
  </div>
);

const RuleCard = ({ title, value, desc, accent }: { title: string, value: string, desc: string, accent: string }) => (
  <div className="bg-zinc-900 border border-white/5 p-6 rounded-xl hover:border-white/20 transition-colors flex flex-col h-full">
    <div className={`w-8 h-1 mb-4 ${accent}`}></div>
    <div className="text-[10px] uppercase font-bold text-gray-500 tracking-widest mb-1">{value}</div>
    <h3 className="text-2xl font-black text-white italic mb-4">{title}</h3>
    <p className="text-sm text-gray-400 leading-relaxed flex-grow">{desc}</p>
  </div>
);

// --- MAIN APP ---

export default function App() {
  const [page, setPage] = useState<Page>('home');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-red-600 selection:text-white">
      <Navbar currentPage={page} setPage={setPage} />
      
      <main>
        <AnimatePresence mode="wait">
          {page === 'home' && <HomePage key="home" setPage={setPage} />}
          {page === 'rules' && <RulesPage key="rules" />}
          {page === 'organizations' && <OrganizationsPage key="organizations" setPage={setPage} />}
          {page === 'download' && <DownloadPage key="download" />}
          {page === 'contact' && <ContactPage key="contact" />}
        </AnimatePresence>
      </main>

      <footer className="py-20 border-t border-white/5 bg-zinc-950 mt-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-red-600 flex items-center justify-center">
                  <Trophy size={16} />
                </div>
                <span className="text-lg font-bold tracking-tighter uppercase italic">IpponEngine</span>
              </div>
              <p className="text-gray-500 max-w-md italic">"Invece di usare carta e penna, il nostro programma fa tutto in un secondo."</p>
            </div>
            <div className="flex flex-col md:items-end gap-2">
              <span className="text-[10px] uppercase font-black tracking-widest text-gray-600 mb-2">Creators</span>
              <div className="text-3xl font-black text-white italic tracking-tighter">Luigi Romanzi</div>
              <div className="text-3xl font-black text-white italic tracking-tighter uppercase">& Nicolò Broglia</div>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-8 border-t border-white/5">
            <div className="text-xs text-gray-600 font-mono">
              © 2026 IpponEngine. Sviluppato per fini didattici.
            </div>
            <div className="flex gap-6">
              <Github className="text-gray-600 hover:text-white cursor-pointer transition-colors" size={20} />
              <Activity className="text-gray-600 hover:text-white cursor-pointer transition-colors" size={20} />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
