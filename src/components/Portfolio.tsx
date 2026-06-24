import React, { useState } from 'react';
import { PROJECTS } from '../data';
import { Project } from '../types';
import { MapPin, Search, Maximize2, Sparkles, Filter } from 'lucide-react';

export default function Portfolio() {
  const [filter, setFilter] = useState<'all' | 'residential' | 'commercial'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filteredProjects = PROJECTS.filter((proj) => {
    const matchesFilter = filter === 'all' || proj.category === filter;
    const matchesSearch =
      proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.area.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="py-8" id="portfolio-section">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 border-b border-editorial-bark/10 pb-6">
        <div>
          <span className="text-editorial-gold-dark font-sans text-xs tracking-[0.25em] uppercase font-bold block mb-2">
            Realized Masterpieces
          </span>
          <h2 className="text-3xl font-serif text-editorial-bark tracking-tight font-bold">
            Project Galleries
          </h2>
          <p className="text-editorial-bark/70 font-sans text-sm mt-1">
            Browse our actual completed renovation sites in Badlapur and neighboring circles.
          </p>
        </div>

        {/* Filter Handles */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            id="filter-all-btn"
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-full font-sans text-xs font-semibold tracking-wide transition-all cursor-pointer ${
              filter === 'all'
                ? 'gold-gradient text-white shadow-md'
                : 'bg-white border border-editorial-bark/10 text-editorial-bark hover:bg-editorial-neutral/10'
            }`}
          >
            All Projects ({PROJECTS.length})
          </button>
          <button
            id="filter-res-btn"
            onClick={() => setFilter('residential')}
            className={`px-4 py-2 rounded-full font-sans text-xs font-semibold tracking-wide transition-all cursor-pointer ${
              filter === 'residential'
                ? 'gold-gradient text-white shadow-md'
                : 'bg-white border border-editorial-bark/10 text-editorial-bark hover:bg-editorial-neutral/10'
            }`}
          >
            Residential Sites
          </button>
          <button
            id="filter-comm-btn"
            onClick={() => setFilter('commercial')}
            className={`px-4 py-2 rounded-full font-sans text-xs font-semibold tracking-wide transition-all cursor-pointer ${
              filter === 'commercial'
                ? 'gold-gradient text-white shadow-md'
                : 'bg-white border border-editorial-bark/10 text-editorial-bark hover:bg-editorial-neutral/10'
            }`}
          >
            Commercial Sites
          </button>
        </div>
      </div>

      {/* Search Input bar */}
      <div className="mb-8 max-w-md" id="search-container">
        <div className="relative">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-editorial-gold-dark">
            <Search className="h-4 w-4" />
          </span>
          <input
            id="project-search-input"
            type="text"
            placeholder="Search by area, material, room..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-[#fdfaf5] border border-editorial-bark/15 rounded-full text-sm text-editorial-bark placeholder-editorial-bark/40 focus:outline-none focus:ring-1 focus:ring-editorial-gold-dark focus:border-editorial-gold-dark font-sans transition-all"
          />
        </div>
      </div>

      {/* Grid Container */}
      {filteredProjects.length === 0 ? (
        <div className="text-center py-16 bg-[#fdfaf5] rounded-tr-[40px] rounded-bl-[40px] border border-dashed border-editorial-gold-dark/20" id="no-projects-view">
          <p className="text-editorial-bark/50 font-sans text-sm">No matched design sites found. Try searching for something else!</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setFilter('all');
            }}
            className="mt-3 text-editorial-gold-dark font-sans font-semibold text-xs tracking-wide hover:underline cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="portfolio-grid">
          {filteredProjects.map((project, idx) => (
            <div
              key={project.id}
              id={`project-${project.id}`}
              className="group bg-white rounded-tr-[45px] rounded-bl-[45px] overflow-hidden border border-editorial-bark/10 card-shadow transition-all duration-300 flex flex-col cursor-pointer hover:-translate-y-1"
              onClick={() => setActiveProject(project)}
            >
              {/* Photo Box */}
              <div className="relative aspect-video overflow-hidden bg-stone-100">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-stone-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-stone-900/95 text-amber-400 p-2.5 rounded-full shadow-lg border border-yellow-500/20 hover:scale-110 transition-transform">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </div>
                {/* Category tag badges */}
                <div className="absolute top-3 left-3 flex gap-1.5 flex-wrap">
                  <span className={`text-[10px] uppercase tracking-wider font-extrabold px-2.5 py-1 rounded-full shadow-sm text-white ${
                    project.category === 'residential' ? 'bg-amber-600/90 backdrop-blur-sm' : 'bg-slate-800/90 backdrop-blur-sm'
                  }`}>
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Text Card details */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-stone-400 mb-1.5">
                    <MapPin className="h-3 w-3 shrink-0 text-amber-500" />
                    <span className="text-[11px] font-medium tracking-wide">
                      {project.area}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg text-stone-900 font-medium group-hover:text-amber-700 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-stone-500 text-xs font-sans mt-2 line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between">
                  <span className="text-[10px] font-sans font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded">
                    {project.features[0] || 'Premium Woodwork'}
                  </span>
                  <span className="text-xs font-semibold text-stone-400 group-hover:text-amber-500 transition-colors flex items-center gap-0.5">
                    View Details &rarr;
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Dynamic Detail Modal */}
      {activeProject && (
        <div
          id="project-detail-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-sm animate-fade-in"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-xl w-full max-w-3xl overflow-hidden animate-slide-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Image Header */}
            <div className="relative aspect-[2/1] bg-stone-100">
              <img
                src={activeProject.image}
                alt={activeProject.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <button
                id="close-modal-btn"
                onClick={() => setActiveProject(null)}
                className="absolute top-4 right-4 bg-stone-900/80 hover:bg-stone-900 text-white p-2 rounded-full shadow transition-all hover:scale-105"
              >
                &times;
              </button>
              <div className="absolute bottom-4 left-4 bg-stone-900/75 backdrop-blur-xs px-3.5 py-1.5 rounded-lg border border-yellow-500/10 text-white flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-amber-400" />
                <span className="text-xs font-semibold tracking-wide">
                  {activeProject.area} (Maharashtra)
                </span>
              </div>
            </div>

            {/* Modal details */}
            <div className="p-6">
              <div className="flex items-center gap-2 mb-3">
                <span className={`text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-md text-white ${
                  activeProject.category === 'residential' ? 'bg-amber-600' : 'bg-slate-800'
                }`}>
                  Shree {activeProject.category} Site
                </span>
                <span className="text-stone-400 text-xs">| Verified Client Renovation</span>
              </div>
              <h3 className="font-serif text-2xl text-stone-900 font-bold mb-3">
                {activeProject.title}
              </h3>
              <p className="text-stone-600 font-sans text-sm leading-relaxed mb-6">
                {activeProject.description}
              </p>

              {/* Key construction features list */}
              <div className="bg-stone-50 rounded-xl p-4 border border-stone-100">
                <h4 className="text-stone-800 font-bold font-sans text-xs uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                  Execution Spec Sheets
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeProject.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2 text-stone-600 font-sans text-xs">
                      <span className="text-amber-500 font-serif font-bold mt-0.5">&#10004;</span>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Consultation call layout inside Modal */}
              <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 pt-5 border-t border-stone-100">
                <div className="text-center sm:text-left">
                  <p className="text-stone-400 text-xs font-sans">Want a similar setup in Badlapur?</p>
                  <p className="text-stone-800 font-bold text-sm">Consultation is FREE</p>
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                  <a
                    href="https://wa.me/918208476979?text=Hi%20Shree%20Interior%20Designers,%20I%20saw%20your%20project%20*%20The%20Golden%20Crest%20Living%20Room%20*%20and%20interested%20in%20a%20similar%20renovation."
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 sm:flex-initial text-center bg-emerald-600 hover:bg-emerald-700 text-white font-sans text-xs font-bold px-4 py-2.5 rounded-lg transition-transform hover:scale-102 flex items-center justify-center gap-1.5 shadow-sm"
                  >
                    Discuss on WhatsApp
                  </a>
                  <button
                    onClick={() => setActiveProject(null)}
                    className="bg-stone-100 hover:bg-stone-200 text-stone-700 font-sans text-xs font-bold px-4 py-2.5 rounded-lg transition-all"
                  >
                    Back to Gallery
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
