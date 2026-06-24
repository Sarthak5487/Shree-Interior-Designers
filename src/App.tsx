import React, { useState } from 'react';
import Logo from './components/Logo';
import Portfolio from './components/Portfolio';
import GoogleProfileCompanion from './components/GoogleProfileCompanion';
import { SERVICES } from './data';
import {
  Phone,
  Mail,
  MapPin,
  Sparkles,
  Home,
  Briefcase,
  Layers,
  ChefHat,
  FolderClosed,
  Hammer,
  Menu,
  X,
  ExternalLink,
  MessageSquare,
  Star,
  Compass,
  Zap,
  Info
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'portfolio' | 'gbp'>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Helper dictionary to dynamically load lucide icons for Services
  const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
    Home: Home,
    Briefcase: Briefcase,
    Layers: Layers,
    ChefHat: ChefHat,
    FolderClosed: FolderClosed,
    Hammer: Hammer,
  };

  const handleTabChange = (tab: 'home' | 'portfolio' | 'gbp') => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    // Smooth scroll top on tab switch
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-editorial-cream text-editorial-bark font-sans selection:bg-editorial-gold-light/20 selection:text-editorial-bark flex flex-col justify-between">
      
      {/* 1. BRAND GLOBAL TOP HEADER BANNER */}
      <div className="bg-editorial-bark text-[#fdfaf5]/90 py-2.5 px-4 text-center text-xs border-b border-editorial-bark/40" id="top-announcement-banner">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-6 font-medium">
          <span className="flex items-center gap-1">
            <Sparkles className="h-3.5 w-3.5 text-editorial-gold-light shrink-0" />
            <span className="tracking-wider">Badlapur East / West & Ambernath Turnkey Interior Work</span>
          </span>
          <span className="hidden sm:inline-block text-editorial-neutral/30">|</span>
          <a
            href="tel:+918208476979"
            className="hover:text-editorial-gold-light transition-colors flex items-center gap-1 text-editorial-cream"
          >
            <Phone className="h-3.5 w-3.5 shrink-0 text-editorial-gold-light" />
            <span className="serif font-bold text-sm tracking-wide">+91 8208476979</span>
          </a>
        </div>
      </div>

      {/* 2. NAVIGATION BAR (Clean Horizontal Setup with exact vector logo) */}
      <header className="sticky top-0 z-40 bg-[#fdfaf5]/90 backdrop-blur-md border-b border-editorial-bark/10 shadow-xs" id="main-navigation-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          
          {/* Logo linkage */}
          <div className="cursor-pointer" onClick={() => handleTabChange('home')}>
            <Logo layout="horizontal" size="md" />
          </div>

          {/* Desktop Nav Actions */}
          <nav className="hidden lg:flex items-center gap-1.5" id="desktop-navbar">
            <button
              onClick={() => handleTabChange('home')}
              className={`px-4 py-2 font-sans text-[11px] font-bold tracking-widest uppercase transition-all ${
                activeTab === 'home'
                  ? 'text-editorial-bark border-b-2 border-editorial-gold-dark'
                  : 'text-editorial-bark/60 hover:text-editorial-bark border-b-2 border-transparent hover:border-editorial-bark/20'
              }`}
            >
              Showroom
            </button>
            <button
              id="nav-portfolio-btn"
              onClick={() => handleTabChange('portfolio')}
              className={`px-4 py-2 font-sans text-[11px] font-bold tracking-widest uppercase transition-all ${
                activeTab === 'portfolio'
                  ? 'text-editorial-bark border-b-2 border-editorial-gold-dark'
                  : 'text-editorial-bark/60 hover:text-editorial-bark border-b-2 border-transparent hover:border-editorial-bark/20'
              }`}
            >
              Galleries
            </button>
            <button
              id="nav-gbp-btn"
              onClick={() => handleTabChange('gbp')}
              className={`px-4 py-2 font-sans text-[11px] font-bold tracking-widest uppercase transition-all ${
                activeTab === 'gbp'
                  ? 'text-editorial-bark border-b-2 border-editorial-gold-dark'
                  : 'text-editorial-bark/60 hover:text-editorial-bark border-b-2 border-transparent hover:border-editorial-bark/20'
              }`}
            >
              GBP Planner
            </button>
          </nav>

          {/* Call Consultation button */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="https://wa.me/918208476979?text=Hi%20Shree%20Interior%20Designers!%20I%20am%20interested%20in%20appointing%20a%20turnkey%20interior%20quote%20consultation."
              target="_blank"
              rel="noreferrer"
              className="gold-gradient hover:opacity-90 text-white font-sans text-xs font-bold px-5 py-2.5 rounded-full transition-all shadow-md flex items-center gap-1.5 hover:scale-102"
            >
              <MessageSquare className="h-4 w-4 fill-white" />
              <span>WhatsApp Manoj</span>
            </a>
          </div>

          {/* Mobile menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded-lg"
            id="mobile-nav-toggle"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile menu expanded overlay */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-stone-200 px-4 py-4 space-y-2.5 animate-fade-in" id="mobile-nav-drawer">
            <button
              onClick={() => handleTabChange('home')}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-xs font-extrabold uppercase tracking-wider block ${
                activeTab === 'home' ? 'bg-amber-50 text-amber-800' : 'text-stone-700 hover:bg-stone-50'
              }`}
            >
              Showroom Home
            </button>
            <button
              id="mobile-nav-portfolio"
              onClick={() => handleTabChange('portfolio')}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-xs font-extrabold uppercase tracking-wider block ${
                activeTab === 'portfolio' ? 'bg-amber-50 text-amber-800' : 'text-stone-700 hover:bg-stone-50'
              }`}
            >
              Project Galleries
            </button>
            <button
              id="mobile-nav-gbp"
              onClick={() => handleTabChange('gbp')}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-xs font-extrabold uppercase tracking-wider block ${
                activeTab === 'gbp' ? 'bg-amber-50 text-amber-800' : 'text-stone-700 hover:bg-stone-50'
              }`}
            >
              Google Business Companion
            </button>
            
            <div className="pt-3 border-t border-stone-100 flex gap-2">
              <a
                href="tel:8208476979"
                className="flex-1 text-center bg-stone-900 text-white font-sans text-xs font-bold py-2 rounded-lg flex items-center justify-center gap-1.5"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Call Now</span>
              </a>
              <a
                href="https://wa.me/918208476979"
                className="flex-1 text-center bg-emerald-600 text-white font-sans text-xs font-bold py-2 rounded-lg flex items-center justify-center gap-1.5"
              >
                <MessageSquare className="h-3.5 w-3.5 fill-white" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {/* 3. MAIN CONTAINER HUB SECTION */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-6 pr-print:p-0">
        
        {/* TAB 1: BRAND SHOWROOM LANDING PAGE */}
        {activeTab === 'home' && (
          <div className="space-y-16 animate-fade-in" id="showroom-tab">
            
            {/* HERO SEGMENT - Blends luxury background, clean serif typography & key details */}
            <div
              className="relative rounded-tr-[50px] rounded-bl-[50px] md:rounded-tr-[100px] md:rounded-bl-[100px] overflow-hidden bg-editorial-bark text-white aspect-[21/9] min-h-[380px] flex items-center p-6 sm:p-12 lg:p-16 card-shadow border border-editorial-gold-light/20"
              id="hero-banner-section"
            >
              {/* Generated living room image acting as high-quality background */}
              <div className="absolute inset-0 z-0">
                <img
                  src="/src/assets/images/luxury_living_room_1782225769532.jpg"
                  alt="Luxury Living Room"
                  className="w-full h-full object-cover opacity-35 filter brightness-95 saturate-75"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#2d2926] via-[#2d2926]/90 to-transparent" />
              </div>

              {/* Text overlays block */}
              <div className="relative z-10 max-w-xl space-y-4 sm:space-y-6" id="hero-text-overlay">
                <span className="text-editorial-gold-light font-sans text-[11px] font-bold uppercase tracking-[0.3em] flex items-center gap-2">
                  <Star className="h-3.5 w-3.5 fill-editorial-gold-light text-editorial-gold-light" />
                  <span>PREMIER DESIGNER OF MAHARASHTRA</span>
                </span>
                
                <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
                  SHREE <br className="hidden sm:inline" />
                  <span className="text-editorial-gold-light italic">Interior</span> Designers
                </h1>

                <p className="text-stone-300 font-sans text-xs sm:text-sm leading-relaxed max-w-md opacity-95">
                  "Creating the Art of Stylish Living." Translating our client's vision into highly optimized, visually stunning residential homes and robust commercial workspace sites.
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    id="hero-goto-portfolio"
                    onClick={() => handleTabChange('portfolio')}
                    className="gold-gradient hover:opacity-90 text-white font-sans text-xs font-bold px-6 py-3.5 rounded-full transition-transform hover:scale-102 flex items-center gap-1.5 shadow-md cursor-pointer"
                  >
                    <span>View Galleries ({SERVICES.length}+ categories)</span>
                  </button>
                </div>
              </div>
            </div>

            {/* QUICK CONTACT HEADER METRICS BAR (Horizontal stats with left copper lines) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-white/90 backdrop-blur-sm border-l-4 border-editorial-gold-light rounded-tr-[30px] rounded-bl-[30px] p-6.5 card-shadow" id="quick-metric-hub">
              <div className="flex items-center gap-4 border-b md:border-b-0 md:border-r border-editorial-bark/5 pb-4 md:pb-0 pr-0 md:pr-4">
                <div className="p-3 bg-[#fdfaf5] text-[#8b5e3c] rounded-full border border-editorial-gold-light/20 shadow-xs">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-editorial-bark/55 text-[10px] font-bold uppercase tracking-wider block">Call Direct Line</span>
                  <a href="tel:+918208476979" className="font-sans font-extrabold text-sm text-editorial-bark transition-colors hover:text-editorial-gold-dark block mt-0.5">82084 76979</a>
                </div>
              </div>

              <div className="flex items-center gap-4 border-b md:border-b-0 md:border-r border-editorial-bark/5 pb-4 md:pb-0 pr-0 md:pr-4">
                <div className="p-3 bg-[#fdfaf5] text-[#8b5e3c] rounded-full border border-editorial-gold-light/20 shadow-xs">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-editorial-bark/55 text-[10px] font-bold uppercase tracking-wider block">Official Email ID</span>
                  <a href="mailto:manojj2777@gmail.com" className="font-sans font-extrabold text-sm text-editorial-bark transition-colors hover:text-editorial-gold-dark block mt-0.5">manojj2777@gmail.com</a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3 bg-[#fdfaf5] text-[#8b5e3c] rounded-full border border-editorial-gold-light/20 shadow-xs">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-editorial-bark/55 text-[10px] font-bold uppercase tracking-wider block">Primary Service Zone</span>
                  <p className="font-sans font-extrabold text-xs text-editorial-bark mt-0.5">Badlapur & Ambernath, MH</p>
                </div>
              </div>
            </div>

            {/* SERVICES SECTION */}
            <div className="space-y-8" id="services-grid-section">
              <div className="text-center max-w-xl mx-auto">
                <span className="text-editorial-gold-dark font-sans text-xs tracking-[0.25em] uppercase font-bold block mb-2">Our Capabilities</span>
                <h2 className="text-3xl font-serif text-editorial-bark tracking-tight font-bold">Bespoke Design Categories</h2>
                <p className="text-editorial-bark/70 font-sans text-xs mt-2 leading-relaxed">
                  Whether you are planning to renovate a 1BHK apartment near Katrap road or set up a modern showroom, we manage the complete carpentry, ceilings, plumbing, and painting turnkey scopes.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="services-card-grid">
                {SERVICES.map((serv) => {
                  const Icon = iconMap[serv.iconName] || Home;
                  return (
                    <div
                      key={serv.id}
                      id={`serv-${serv.id}`}
                      className="group bg-white p-7 rounded-tr-[40px] rounded-bl-[40px] border-l-4 border-editorial-gold-light/70 hover:border-editorial-gold-dark card-shadow transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
                    >
                      <div className="space-y-4">
                        <div className="p-3 gold-gradient text-white rounded-full w-fit transition-transform group-hover:scale-105 duration-300 shadow-sm border border-white/10">
                          <Icon className="h-5 w-5" />
                        </div>
                        <h3 className="font-serif text-xl font-bold text-editorial-bark tracking-tight group-hover:text-editorial-gold-dark transition-colors">
                          {serv.title}
                        </h3>
                        <p className="text-editorial-bark/70 text-xs font-sans leading-relaxed">
                          {serv.description}
                        </p>
                      </div>

                      {/* features bullets */}
                      <div className="mt-5 pt-4 border-t border-editorial-bark/5 space-y-2">
                        {serv.features.slice(0, 3).map((feat, idx) => (
                          <div key={idx} className="flex items-center gap-1.5 text-[10px] text-editorial-bark/75 font-semibold font-sans">
                            <span className="text-editorial-gold-dark">&#10004;</span>
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* DESIGN COLLATERAL HIGHLIGHT AREA */}
            <div className="overflow-hidden border border-editorial-bark/10 rounded-tr-[60px] rounded-bl-[60px] bg-white/60 card-shadow" id="promotional-bento-split">
              <div className="p-8 sm:p-12 space-y-4 flex flex-col justify-between">
                <div className="space-y-4 max-w-3xl">
                  <span className="bg-editorial-gold-light/10 text-editorial-gold-dark font-sans text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider inline-block">
                    For Homeowners
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-editorial-bark font-bold leading-tight">
                    Request a Custom Turnkey Project Quotation
                  </h3>
                  <p className="text-editorial-bark/75 text-sm font-sans leading-relaxed">
                    Avoid contractor guesswork. Contact Manoj directly on WhatsApp to coordinate a precise turnkey budget estimation specifying premium BWR marine ply, carpenter labor, custom ceilings, painting, and German-tech soft-close fittings for your property in Badlapur.
                  </p>
                </div>
                <a
                  id="showroom-to-whatsapp"
                  href="https://wa.me/918208476979?text=Hi%20Shree%20Interior%20Designers!%20I%20am%20interested%20in%20a%20custom%20turnkey%20interior%20project%20quotation%20for%20my%20Badlapur%20property."
                  target="_blank"
                  rel="noreferrer"
                  className="gold-gradient hover:opacity-90 text-white font-sans text-xs font-bold py-3.5 px-6 rounded-full block text-center w-fit shadow-md transition-transform hover:scale-102 cursor-pointer mt-6"
                >
                  Request Turnkey Quote &rarr;
                </a>
              </div>
            </div>

            {/* ACCENT BRAND STATEMENT BANNER */}
            <div className="bg-editorial-bark text-editorial-cream py-14 rounded-tr-[60px] rounded-bl-[60px] text-center px-6 relative overflow-hidden border border-editorial-gold-light/20 card-shadow" id="showroom-brand-stamp">
              <div className="absolute top-0 right-0 w-32 h-32 bg-editorial-gold-light/5 rounded-full blur-2xl" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-editorial-gold-dark/5 rounded-full blur-2xl" />
              
              {/* Decorative design dots */}
              <div className="absolute inset-0 opacity-5 pointer-events-none">
                <div className="w-full h-full" style={{ backgroundImage: 'radial-gradient(#c5a059 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
              </div>

              <Logo layout="emblem" size="md" className="mx-auto block opacity-90 scale-90 mb-4" lightText={true} />
              <p className="font-serif text-2xl sm:text-3xl italic max-w-2xl mx-auto leading-relaxed text-[#c5a059] font-medium">
                "We don't just decorate rooms. We curate cohesive, tailored sanctuaries where your family feels at absolute peace."
              </p>
              <span className="text-[10px] opacity-60 uppercase tracking-[0.25em] font-sans block mt-4 font-bold">Shree Interior Designers • MH</span>
            </div>

          </div>
        )}

        {/* TAB 2: FILTERABLE PROJECT GALLERIES */}
        {activeTab === 'portfolio' && (
          <div className="animate-fade-in" id="portfolio-tab">
            <Portfolio />
          </div>
        )}

        {/* TAB 5: GOOGLE MARKETING PLANNING TOOL */}
        {activeTab === 'gbp' && (
          <div className="animate-fade-in" id="gbp-tab">
            <GoogleProfileCompanion />
          </div>
        )}

      </main>

      {/* 4. SOLID PROFESSIONAL BRAND FOOTER BLOCK */}
      <footer className="bg-[#2d2926] text-editorial-neutral/70 pt-16 pb-24 mt-16 border-t border-editorial-gold-light/35 relative z-20" id="global-showroom-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-10 pb-10 border-b border-white/5">
            {/* Column 1: business presentation with replica logo */}
            <div className="md:col-span-5 space-y-4">
              <Logo layout="horizontal" size="custom" className="h-10 text-white" lightText={true} />
              <p className="text-xs text-editorial-neutral/80 font-sans leading-relaxed max-w-sm">
                Premium residential and modern commercial interior design designers based in Badlapur, Maharashtra. Dedicated to the "Art of Stylish Living".
              </p>
              <div className="text-[11px] bg-black/20 border border-white/5 text-editorial-gold-light p-2.5 rounded-lg w-fit font-mono">
                📍 Badlapur & Ambernath, MH
              </div>
            </div>

            {/* Column 2: links */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#fdfaf5]/90 font-sans">Business Sections</h4>
              <ul className="space-y-2 text-xs font-sans text-editorial-cream/80">
                <li>
                  <button onClick={() => handleTabChange('home')} className="hover:text-editorial-gold-light transition-colors cursor-pointer">Showroom Catalog</button>
                </li>
                <li>
                  <button onClick={() => handleTabChange('portfolio')} className="hover:text-editorial-gold-light transition-colors cursor-pointer">Project Galleries</button>
                </li>
              </ul>
            </div>

            {/* Column 3: branding tools */}
            <div className="md:col-span-4 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#fdfaf5]/90 font-sans">Local Optimization</h4>
              <ul className="space-y-2 text-xs font-sans text-editorial-cream/80">
                <li>
                  <button onClick={() => handleTabChange('gbp')} className="hover:text-editorial-gold-light transition-colors cursor-pointer">Google Business Planner</button>
                </li>
                <li className="text-white/45 block mt-2 text-[10px] font-sans italic">
                  *No official Instagram account configured.
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] text-editorial-cream/50 font-sans gap-4" id="footer-legals">
            <p>&copy; {new Date().getFullYear()} Shree Interior Designers. All Rights Reserved.</p>
            <p>Designed and Built for Manoj • Badlapur, MH</p>
          </div>

        </div>
      </footer>

      {/* 5. FIXED FLOATING CONSTANT UTILITY HUB FOR QUICK DIRECT MOBILE REACH */}
      <div className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-50 flex flex-col gap-2.5" id="floating-actions-hub">
        
        {/* Dynamic Dial Phone icon */}
        <a
          href="tel:+918208476979"
          className="bg-stone-900 border border-stone-800 hover:bg-stone-950 text-white p-3 sm:p-3.5 rounded-full shadow-lg transition-transform hover:scale-110 flex items-center justify-center border border-stone-800"
          id="floating-call-direct"
          title="Call Manoj Direct"
        >
          <Phone className="h-5 w-5 fill-white text-stone-900 animate-pulse" />
        </a>

        {/* Whatsapp chat button */}
        <a
          href="https://wa.me/918208476979?text=Hi%20Shree%20Interior%20Designers!%20I%20am%20interested%20in%20an%20interior%20design%20consultation%20appointment."
          target="_blank"
          rel="noreferrer"
          className="bg-emerald-600 hover:bg-emerald-700 text-white p-3 sm:p-3.5 rounded-full shadow-lg transition-transform hover:scale-110 flex items-center justify-center"
          id="floating-whatsapp-direct"
          title="WhatsApp Manoj"
        >
          <MessageSquare className="h-5 w-5 fill-white text-emerald-600" />
        </a>

      </div>

    </div>
  );
}
