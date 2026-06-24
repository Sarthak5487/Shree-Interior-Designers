import React, { useState, useEffect } from 'react';
import { GBP_OPTIMIZATION_STEPS, LOCAL_SEO_SAMPLES } from '../data';
import Logo from './Logo';
import {
  Sparkles,
  Phone,
  MapPin,
  Compass,
  Star,
  Copy,
  Check,
  CheckSquare,
  Square,
  MessageSquare,
  Clock,
  Instagram
} from 'lucide-react';

export default function GoogleProfileCompanion() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState<'mobile-search' | 'copy-paste'>('mobile-search');

  // Load step progress from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem('shree_gbp_progress');
    if (saved) {
      try {
        setCompletedSteps(JSON.parse(saved));
      } catch (e) {
        // ignore
      }
    }
  }, []);

  const toggleStep = (index: number) => {
    let next: number[];
    if (completedSteps.includes(index)) {
      next = completedSteps.filter((i) => i !== index);
    } else {
      next = [...completedSteps, index];
    }
    setCompletedSteps(next);
    localStorage.setItem('shree_gbp_progress', JSON.stringify(next));
  };

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const completionPercent = Math.round((completedSteps.length / GBP_OPTIMIZATION_STEPS.length) * 100);

  return (
    <div className="py-8" id="gbp-companion-section">
      {/* Informative Lead Header */}
      <div className="mb-10 text-center max-w-2xl mx-auto font-sans">
        <span className="text-[#8b5e3c] bg-[#fdfaf5] border border-editorial-gold-dark/15 font-sans text-xs tracking-wider px-3 py-1 rounded-full font-bold inline-block mb-3 shadow-xs">
          ⭐ Local Business Accelerator (Badlapur Ranker)
        </span>
        <h2 className="text-3xl font-serif text-editorial-bark tracking-tight font-bold">
          Google Business Blueprint
        </h2>
        <p className="text-editorial-bark/70 font-sans text-sm mt-2 leading-relaxed">
          Google Maps is where 90% of local homeowners in Badlapur search for designers. 
          Use this interactive planner to dominate local searches, completely free of charge!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start" id="gbp-bento-layout">
        
        {/* LEFT COLUMN: Setup Planner & SEO Assets */}
        <div className="space-y-6">
          
          {/* Progress Board */}
          <div className="bg-[#fdfaf5] border border-editorial-bark/10 p-6 rounded-tr-[30px] rounded-bl-[30px] card-shadow" id="gbp-progress-panel">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-sans font-bold text-editorial-bark text-sm tracking-wide uppercase">
                Optimizing Storefront Setup
              </h3>
              <span className="text-editorial-gold-dark bg-[#ebdcb9]/30 text-xs font-bold px-2.5 py-0.5 rounded-full">
                {completionPercent}% Complete
              </span>
            </div>
            {/* Progress bar */}
            <div className="w-full h-2 bg-editorial-neutral rounded-full overflow-hidden mb-5">
              <div
                className="h-full gold-gradient transition-all duration-500"
                style={{ width: `${completionPercent}%` }}
              />
            </div>

            {/* Checklist */}
            <div className="space-y-3.5">
              {GBP_OPTIMIZATION_STEPS.map((step, idx) => {
                const isDone = completedSteps.includes(idx);
                return (
                  <div
                    key={idx}
                    id={`gbp-step-${idx}`}
                    onClick={() => toggleStep(idx)}
                    className={`flex items-start gap-3 p-3 rounded-xl cursor-pointer transition-all border ${
                      isDone
                        ? 'bg-emerald-50/45 border-emerald-300/60 shadow-xs'
                        : 'bg-white border-editorial-bark/10 hover:border-editorial-gold-dark/40'
                    }`}
                  >
                    <button className="mt-0.5 shrink-0 text-editorial-gold-dark hover:text-editorial-gold-light">
                      {isDone ? (
                        <CheckSquare className="h-5 w-5 text-emerald-600" />
                      ) : (
                        <Square className="h-5 w-5 text-stone-400" />
                      )}
                    </button>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className={`text-xs font-bold font-sans tracking-wide uppercase ${isDone ? 'line-through text-stone-400' : 'text-stone-800'}`}>
                          {step.title}
                        </h4>
                        <span className={`text-[9px] px-1.5 py-0.2 rounded font-sans uppercase font-bold tracking-wider ${
                          isDone ? 'bg-stone-200 text-stone-400' : 'bg-editorial-gold-light/20 text-editorial-gold-dark'
                        }`}>
                          {step.badge}
                        </span>
                      </div>
                      <p className={`text-xs font-sans mt-1 leading-relaxed ${isDone ? 'text-stone-400' : 'text-stone-500'}`}>
                        {step.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick-Access copy items */}
          <div className="bg-white/95 border border-editorial-bark/10 p-6 rounded-tr-[30px] rounded-bl-[30px] card-shadow">
            <h3 className="font-serif text-lg text-editorial-bark font-bold mb-4 flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-editorial-gold-dark" />
              Local SEO Copy Templates
            </h3>

            <div className="space-y-4">
              {/* Profile Description */}
              <div className="border border-stone-100 rounded-xl p-3 bg-stone-5/50" id="seo-desc-card">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-sans font-bold tracking-wider uppercase text-stone-400">
                    Google Profile Description (About Us)
                  </span>
                  <button
                    onClick={() => handleCopy(LOCAL_SEO_SAMPLES.aboutUs, 'desc')}
                    className="text-stone-500 hover:text-editorial-gold-dark flex items-center gap-1 text-xs font-sans font-semibold transition-colors cursor-pointer"
                  >
                    {copiedKey === 'desc' ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-600" />
                        <span className="text-emerald-600">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="text-stone-600 text-[11px] font-sans leading-relaxed italic bg-white p-2.5 rounded border border-stone-100">
                  {LOCAL_SEO_SAMPLES.aboutUs}
                </p>
              </div>

              {/* Review template */}
              <div className="border border-stone-100 rounded-xl p-3 bg-stone-10/50" id="seo-review-card">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-sans font-bold tracking-wider uppercase text-stone-400">
                    WhatsApp Review Request Script
                  </span>
                  <button
                    onClick={() => handleCopy(LOCAL_SEO_SAMPLES.reviewRequest, 'review')}
                    className="text-stone-500 hover:text-editorial-gold-dark flex items-center gap-1 text-xs font-sans font-semibold transition-colors cursor-pointer"
                  >
                    {copiedKey === 'review' ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-600" />
                        <span className="text-emerald-600">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="text-stone-600 text-[11px] font-sans leading-relaxed italic bg-white p-2.5 rounded border border-stone-100">
                  {LOCAL_SEO_SAMPLES.reviewRequest}
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Mobile Simulated Mock-up Preview */}
        <div className="flex flex-col items-center">
          
          <div className="flex gap-2 mb-4 bg-editorial-neutral/30 p-1 rounded-full border border-editorial-bark/5" id="mockup-tab-head">
            <button
              onClick={() => setActiveTab('mobile-search')}
              className={`px-4 py-1.5 rounded-full font-sans text-xs font-bold cursor-pointer transition-all ${
                activeTab === 'mobile-search' ? 'bg-editorial-bark text-white shadow-xs' : 'text-editorial-bark/65'
              }`}
            >
              Google Maps Mobile View
            </button>
            <button
              onClick={() => setActiveTab('copy-paste')}
              className={`px-4 py-1.5 rounded-full font-sans text-xs font-bold cursor-pointer transition-all ${
                activeTab === 'copy-paste' ? 'bg-editorial-bark text-white shadow-xs' : 'text-editorial-bark/65'
              }`}
            >
              Instagram Bio Layout
            </button>
          </div>

          {activeTab === 'mobile-search' ? (
            /* MOBILE PHONE WRAPPER FOR GOOGLE PROFILE MOCKUP */
            <div
              id="google-simulated-phone"
              className="w-full max-w-[340px] border-[8px] border-slate-900 bg-slate-100 rounded-[36px] overflow-hidden shadow-2xl relative aspect-[9/18]"
            >
              {/* Speaker & notch */}
              <div className="h-5 bg-slate-900 flex items-center justify-center relative">
                <div className="w-16 h-2.5 bg-black rounded-b-xl" />
              </div>

              {/* simulated operating navigation bar */}
              <div className="bg-white px-4 pt-3 pb-2 border-b border-stone-100 flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <div className="w-3.5 h-3.5 bg-amber-500 rounded-full flex items-center justify-center text-[8px] font-extrabold text-white font-sans">G</div>
                  <span className="text-[10px] font-sans font-extrabold tracking-tight text-stone-400">google.co.in</span>
                </div>
                {/* 5G, Wi-Fi status indicators */}
                <div className="flex items-center gap-1.5 text-stone-400 text-[9px] font-mono">
                  <span>9:41 AM</span>
                  <span className="w-2.5 h-1.5 bg-emerald-500 rounded-xs" />
                </div>
              </div>

              {/* simulated search bar */}
              <div className="bg-white px-3 pb-3 border-b border-stone-100">
                <div className="w-full bg-stone-100 py-1.5 px-3.5 rounded-full text-stone-700 text-[10px] font-sans flex items-center gap-2">
                  <span className="text-amber-500 font-extrabold font-serif">Q</span>
                  <span className="font-semibold">interior designers in badlapur</span>
                </div>
              </div>

              {/* Scrollable mockup body */}
              <div className="p-3 space-y-3 h-[calc(100%-110px)] overflow-y-auto bg-stone-50">
                
                {/* Simulated Local Maps Widget */}
                <div className="bg-white border border-stone-200/60 rounded-2xl p-3.5 shadow-xs">
                  {/* Business Main stats */}
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-serif text-lg font-bold text-stone-900 leading-snug">
                        Shree Interior Designers
                      </h4>
                      <p className="text-amber-700 text-[10px] font-bold font-sans tracking-wide">
                        Interior Designer in Badlapur
                      </p>
                    </div>
                    {/* Tiny premium golden vector logo preview in mockup */}
                    <div className="w-10 h-10 shrink-0 border border-amber-500/10 rounded-lg p-0.5 shadow-inner">
                      <Logo layout="emblem" size="sm" />
                    </div>
                  </div>

                  {/* Rating Stars mock */}
                  <div className="flex items-center gap-1 mt-1.5">
                    <span className="text-[11px] font-bold text-stone-900">4.9</span>
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className="h-3 w-3 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-stone-400 text-[9px]">(28 Reviews)</span>
                  </div>

                  {/* Address, timings */}
                  <div className="mt-3.5 space-y-2 text-[10px] text-stone-500 font-sans border-t border-stone-100 pt-3">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3 w-3 text-amber-700 shrink-0" />
                      <span>Badlapur, Maharashtra (Service Area)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-3 w-3 text-amber-700 shrink-0" />
                      <span>Open • Closes 8:00 PM</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-3 w-3 text-emerald-600 shrink-0" />
                      <span className="font-semibold text-stone-800">82084 76979</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-3 gap-2 mt-4 pt-3.5 border-t border-stone-100 text-center">
                    <a
                      href="tel:+918208476979"
                      className="bg-amber-600 hover:bg-amber-700 text-white rounded-lg py-1.5 text-[10px] font-bold font-sans flex items-center justify-center gap-1 shadow-sm"
                    >
                      <Phone className="h-3 w-3" />
                      <span>Call Now</span>
                    </a>
                    <a
                      href={`https://wa.me/918208476979?text=Hi%20Shree%20Interior%20Designers,%20I%20found%20you%20on%20Google%20Maps.%20Interested%20in%20an%20interior%20quote!`}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-stone-50 text-stone-700 border border-stone-200/80 rounded-lg py-1.5 text-[10px] font-bold font-sans flex items-center justify-center gap-1"
                    >
                      <MessageSquare className="h-3 w-3 text-emerald-600" />
                      <span>WhatsApp</span>
                    </a>
                    <div className="bg-stone-50 text-stone-700 border border-stone-200/80 rounded-lg py-1.5 text-[10px] font-bold font-sans flex items-center justify-center gap-1">
                      <Compass className="h-3 w-3 text-amber-500" />
                      <span>Directions</span>
                    </div>
                  </div>
                </div>

                {/* Simulated Google Post */}
                <div className="bg-white border border-stone-200/60 rounded-xl p-3.5 space-y-2">
                  <div className="flex items-center gap-1.5">
                    <div className="w-5 h-5 bg-stone-900 rounded-full flex items-center justify-center text-[7px] text-amber-400 font-extrabold font-serif">S</div>
                    <div>
                      <h5 className="text-[9px] font-bold text-stone-900 font-sans leading-none">Shree Interior Designers</h5>
                      <span className="text-[7px] text-stone-400 font-sans">Posted 2 hours ago</span>
                    </div>
                  </div>
                  <p className="text-[9px] text-stone-600 font-sans leading-relaxed">
                    Check out our latest 2-BHK custom modular kitchen renovation completed near Katrap, Badlapur East. Designed with boiling-water-roof BWR panels and high-gloss soft-close drawers!
                  </p>
                  <div className="aspect-video rounded bg-stone-100 overflow-hidden">
                    <img
                      src="/src/assets/images/luxury_living_room_1782225769532.jpg"
                      alt="Living Room"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                {/* Simulated client reviews */}
                <div className="bg-white border border-stone-200/60 rounded-xl p-3 space-y-2">
                  <span className="text-[10px] font-bold text-stone-900 font-sans block">Client Reviews (5/5)</span>
                  <div className="border-t border-stone-100 pt-2 space-y-2">
                    <div className="text-[8px] font-sans">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-stone-800">Nikhil S. (Kalyan)</span>
                        <span className="text-amber-500 font-bold">★★★★★</span>
                      </div>
                      <p className="text-stone-500 mt-0.5 italic">"Excellent modular kitchen woodwork done on time in Badlapur. Highly recommended for affordable budgets!"</p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          ) : (
            /* INSTAGRAM BIO COPY LAYOUT */
            <div
              id="instagram-bio-phone"
              className="w-full max-w-[340px] border-[8px] border-slate-900 bg-white rounded-[36px] overflow-hidden shadow-2xl relative aspect-[9/18] p-4 space-y-5"
            >
              {/* Notch top spacers */}
              <div className="flex justify-between items-center text-xs text-stone-400 border-b border-stone-100 pb-2">
                <span className="font-bold">instagram_profile</span>
                <span className="font-mono text-[10px]">100% Mobile Ready</span>
              </div>

              {/* Bio layout */}
              <div className="space-y-4 pt-1">
                {/* Profile header */}
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-stone-900 p-0.5 border-2 border-pink-500 flex items-center justify-center overflow-hidden">
                    <Logo layout="emblem" size="custom" className="w-12 h-12" />
                  </div>
                  <div>
                    <h5 className="font-sans font-bold text-stone-900 text-sm">shree.interiors.badlapur</h5>
                    <span className="text-stone-400 text-xs font-sans">Shree Interior Designers</span>
                  </div>
                </div>

                {/* Bio text */}
                <div className="border border-stone-100 rounded-xl p-3 bg-stone-50">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[9px] font-bold font-sans tracking-tight text-pink-600 flex items-center gap-0.5">
                      <Instagram className="h-3 w-3" />
                      Optimized Insta Bio Code
                    </span>
                    <button
                      onClick={() => handleCopy(LOCAL_SEO_SAMPLES.socialBio, 'insta')}
                      className="text-stone-500 hover:text-amber-600 flex items-center gap-1 text-[10px] font-sans font-bold"
                    >
                      {copiedKey === 'insta' ? 'Copied!' : 'Copy Bio'}
                    </button>
                  </div>
                  <pre className="text-stone-700 text-[10px] font-sans leading-relaxed whitespace-pre-wrap">
                    {LOCAL_SEO_SAMPLES.socialBio}
                  </pre>
                </div>

                {/* Post Grid preview mockup */}
                <div className="space-y-1 overflow-hidden h-[240px]">
                  <span className="text-[9px] font-bold text-stone-400 uppercase tracking-widest font-sans block mb-1">Grid Portfolio Preview</span>
                  <div className="grid grid-cols-3 gap-1 h-3/4">
                    <div className="aspect-square bg-stone-100 overflow-hidden rounded">
                      <img src="/src/assets/images/luxury_living_room_1782225769532.jpg" alt="Living Room" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="aspect-square bg-stone-100 overflow-hidden rounded">
                      <img src="/src/assets/images/modern_office_lobby_1782225784603.jpg" alt="Office Lobby" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="aspect-square bg-stone-100 overflow-hidden rounded">
                      <img src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=300" alt="Kitchen" className="w-full h-full object-cover animate-fade-in" referrerPolicy="no-referrer" />
                    </div>
                    <div className="aspect-square bg-stone-100 overflow-hidden rounded">
                      <img src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=300" alt="Bedroom" className="w-full h-full object-cover animate-fade-in" referrerPolicy="no-referrer" />
                    </div>
                    <div className="aspect-square bg-stone-100 overflow-hidden rounded">
                      <img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=300" alt="Clinic" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="aspect-square bg-stone-100 overflow-hidden rounded">
                      <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=300" alt="Boutique" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
