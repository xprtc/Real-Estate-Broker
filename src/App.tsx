import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Sparkles, 
  Home, 
  MapPin, 
  Maximize2, 
  Bed, 
  Bath, 
  ArrowRight,
  MessageSquare,
  X,
  ChevronRight,
  Info
} from 'lucide-react';
import { BentoTile, Button, cn } from './components/UI';
import { mockProperties, queryProperties, type Property } from './services/propertyService';
import ReactMarkdown from 'react-markdown';

export default function App() {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState<Property[]>(mockProperties);
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [comparison, setComparison] = useState<string | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const handleSearch = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!query.trim()) return;

    setIsSearching(true);
    setAiResponse(null);
    setComparison(null);

    const aiResult = await queryProperties(query);
    
    setAiResponse(aiResult.message);
    setComparison(aiResult.comparison || null);
    
    if (aiResult.matchedIds.length > 0) {
      const matched = mockProperties.filter(p => aiResult.matchedIds.includes(p.id));
      setResults(matched);
    } else {
      setResults([]);
    }
    
    setIsSearching(false);
    setIsChatOpen(true);
  };

  const resetSearch = () => {
    setQuery('');
    setResults(mockProperties);
    setAiResponse(null);
    setComparison(null);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [aiResponse]);

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-black/5 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl signature-gradient flex items-center justify-center text-white font-bold text-xl">
              R
            </div>
            <span className="font-display font-bold text-xl tracking-tight">Real Estate <span className="text-primary">Brokers</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 font-medium text-sm text-ink/60">
            <a href="#" className="hover:text-primary transition-colors">Kaufen</a>
            <a href="#" className="hover:text-primary transition-colors">Mieten</a>
            <a href="#" className="hover:text-primary transition-colors">Verkaufen</a>
            <a href="#" className="hover:text-primary transition-colors">Über uns</a>
            <Button variant="outline" size="sm">Kontakt</Button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-12 space-y-16">
        {/* Hero Section */}
        <section className="relative grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/30 text-primary text-sm font-semibold"
            >
              <Sparkles size={16} />
              KI-gestützte Immobiliensuche
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-display font-bold leading-[1.1]"
            >
              Finden Sie Ihr Zuhause <br />
              <span className="text-primary">einfach per Sprache.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-ink/60 max-w-2xl"
            >
              Sagen Sie unserem KI-Assistenten einfach, was Sie suchen. 
              Keine komplizierten Filter mehr – nur echte Konversationen.
            </motion.p>

            {/* AI Search Bar */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-12 p-2 bg-white rounded-[2rem] shadow-2xl shadow-primary/10 border border-black/5 flex items-center gap-4"
            >
              <div className="pl-6 text-primary">
                <Search size={24} />
              </div>
              <form onSubmit={handleSearch} className="flex-1">
                <input 
                  type="text" 
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder='Z.B. "Wohnungen rund um Bern"'
                  className="w-full py-4 bg-transparent outline-none text-lg font-medium placeholder:text-ink/30"
                />
              </form>
              <Button 
                onClick={() => handleSearch()}
                disabled={isSearching || !query.trim()}
                className="flex items-center gap-2"
              >
                {isSearching ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    Suchen
                    <ArrowRight size={18} />
                  </>
                )}
              </Button>
            </motion.div>

            {/* Quick Suggestions */}
            <div className="mt-6 flex flex-wrap gap-3">
              {[
                "Wohnungen in Bern",
                "Häuser mit Garten",
                "Terrassenwohnungen",
              ].map((suggestion, i) => (
                <button 
                  key={i}
                  onClick={() => setQuery(suggestion)}
                  className="px-4 py-2 rounded-full bg-white border border-black/5 text-sm font-medium hover:border-primary hover:text-primary transition-all"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>

          {/* Hero Image - People in Conversation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="/src/images/advise.jpg" 
                alt="Persönliche Beratung"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 glass-card p-6 rounded-3xl flex items-center gap-4 animate-bounce-slow">
              <div className="w-12 h-12 rounded-full signature-gradient flex items-center justify-center text-white">
                <MessageSquare size={24} />
              </div>
              <div>
                <p className="text-xs font-bold text-primary uppercase tracking-wider">Live Support</p>
                <p className="font-bold">Persönliche Beratung</p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Results / Bento Grid */}
        <section className="space-y-8">
          <div className="flex justify-between items-end">
            <div>
              <h2 className="text-3xl font-bold">
                {results.length === mockProperties.length ? "Aktuelle Angebote" : "Suchergebnisse"}
              </h2>
              <p className="text-ink/60">{results.length} Immobilien gefunden</p>
            </div>
            {results.length !== mockProperties.length && (
              <button onClick={resetSearch} className="text-primary font-semibold hover:underline">
                Alle anzeigen
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {results.map((property, index) => (
                <motion.div
                  key={property.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <BentoTile className="p-0 overflow-hidden group h-full flex flex-col">
                    <div className="relative h-64 overflow-hidden">
                      <img 
                        src={property.imageUrl} 
                        alt={property.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-bold uppercase tracking-wider">
                        {property.type === 'apartment' ? 'Wohnung' : property.type === 'house' ? 'Haus' : 'Villa'}
                      </div>
                      {property.hasTerrace && (
                        <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-primary text-white text-xs font-bold">
                          Terrasse
                        </div>
                      )}
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div className="space-y-2">
                        <div className="flex justify-between items-start">
                          <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{property.title}</h3>
                          <span className="text-xl font-bold text-primary">
                            {new Intl.NumberFormat('de-CH', { style: 'currency', currency: 'CHF', maximumFractionDigits: 0 }).format(property.price)}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 text-ink/40 text-sm">
                          <MapPin size={14} />
                          {property.location}
                        </div>
                      </div>

                      <div className="mt-6 pt-6 border-t border-black/5 flex justify-between items-center">
                        <div className="flex gap-4">
                          <div className="flex items-center gap-1 text-ink/60 text-sm">
                            <Bed size={16} />
                            {property.bedrooms}
                          </div>
                          <div className="flex items-center gap-1 text-ink/60 text-sm">
                            <Bath size={16} />
                            {property.bathrooms}
                          </div>
                          <div className="flex items-center gap-1 text-ink/60 text-sm">
                            <Maximize2 size={16} />
                            {property.area} m²
                          </div>
                        </div>
                        <button className="w-10 h-10 rounded-full bg-black/5 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                          <ChevronRight size={20} />
                        </button>
                      </div>
                    </div>
                  </BentoTile>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </section>

        {/* AI Chat Sidebar / Overlay */}
        <AnimatePresence>
          {isChatOpen && (
            <motion.div 
              initial={{ opacity: 0, x: 400 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 400 }}
              className="fixed right-6 bottom-6 top-24 w-full max-w-md z-50 flex flex-col"
            >
              <div className="bg-white rounded-[2.5rem] shadow-2xl border border-black/5 flex flex-col h-full overflow-hidden">
                <div className="p-6 signature-gradient text-white flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                      <Sparkles size={20} />
                    </div>
                    <div>
                      <h3 className="font-bold">KI-Assistent</h3>
                      <p className="text-xs text-white/70">Online & Bereit</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setIsChatOpen(false)}
                    className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-all"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                  {aiResponse && (
                    <div className="space-y-4">
                      <div className="bg-accent/20 p-4 rounded-2xl rounded-tl-none border border-accent/30">
                        <p className="text-sm font-medium text-primary mb-1 flex items-center gap-1">
                          <Sparkles size={14} /> KI-Antwort
                        </p>
                        <p className="text-ink/80 leading-relaxed">{aiResponse}</p>
                      </div>
                      
                      {comparison && (
                        <div className="bg-white p-4 rounded-2xl border border-black/5 shadow-sm">
                          <p className="text-sm font-bold mb-2 flex items-center gap-1">
                            <Info size={14} className="text-primary" /> Vergleich
                          </p>
                          <div className="text-sm text-ink/70 prose prose-sm">
                            <ReactMarkdown>{comparison}</ReactMarkdown>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                  <div ref={chatEndRef} />
                </div>

                <div className="p-4 bg-black/5 border-t border-black/5">
                  <form 
                    onSubmit={handleSearch}
                    className="bg-white rounded-full border border-black/10 p-1 flex items-center gap-2"
                  >
                    <input 
                      type="text" 
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Fragen Sie etwas..."
                      className="flex-1 pl-4 py-2 bg-transparent outline-none text-sm"
                    />
                    <button 
                      type="submit"
                      disabled={isSearching}
                      className="w-10 h-10 rounded-full signature-gradient text-white flex items-center justify-center"
                    >
                      {isSearching ? (
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <ArrowRight size={18} />
                      )}
                    </button>
                  </form>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Chat Trigger */}
        {!isChatOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            onClick={() => setIsChatOpen(true)}
            className="fixed right-8 bottom-8 w-16 h-16 rounded-full signature-gradient text-white shadow-2xl flex items-center justify-center z-40 hover:scale-110 transition-transform"
          >
            <MessageSquare size={28} />
          </motion.button>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-black/5 py-12 px-6 mt-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg signature-gradient flex items-center justify-center text-white font-bold">
                R
              </div>
              <span className="font-display font-bold text-lg tracking-tight">Real Estate Brokers</span>
            </div>
            <p className="text-sm text-ink/50">
              Die Zukunft der Immobiliensuche. <br />
              Powered by AI.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Service</h4>
            <ul className="space-y-2 text-sm text-ink/60">
              <li><a href="#" className="hover:text-primary">Immobilienbewertung</a></li>
              <li><a href="#" className="hover:text-primary">Finanzierung</a></li>
              <li><a href="#" className="hover:text-primary">Rechtliche Beratung</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Unternehmen</h4>
            <ul className="space-y-2 text-sm text-ink/60">
              <li><a href="#" className="hover:text-primary">Über uns</a></li>
              <li><a href="#" className="hover:text-primary">Karriere</a></li>
              <li><a href="#" className="hover:text-primary">Presse</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Rechtliches</h4>
            <ul className="space-y-2 text-sm text-ink/60">
              <li><a href="#" className="hover:text-primary">Impressum</a></li>
              <li><a href="#" className="hover:text-primary">Datenschutz</a></li>
              <li><a href="#" className="hover:text-primary">AGB</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-black/5 text-center text-xs text-ink/30">
          © {new Date().getFullYear()} Real Estate Brokers AG. Alle Rechte vorbehalten.
        </div>
      </footer>
    </div>
  );
}
