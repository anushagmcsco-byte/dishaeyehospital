/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useHospital } from '../context/HospitalContext';
import { BookOpen, Calendar, User, Search, Clock, ArrowRight, X } from 'lucide-react';
import { BlogArticle } from '../types';

export const BlogView: React.FC = () => {
  const { blogArticles } = useHospital();
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Eye Care Tips' | 'Hospital News' | 'Awareness Programs'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);

  const filteredArticles = blogArticles.filter(art => {
    const matchesCategory = selectedCategory === 'All' || art.category === selectedCategory;
    const matchesSearch = art.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          art.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 animate-fadeIn pb-24">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase text-emerald-600 tracking-wider">Clinical Knowledge Hub</span>
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Disha Eye Care Blog</h1>
        <p className="text-sm text-slate-500">Read medical articles written by our senior surgeons, and stay up to date with community outreach campaigns.</p>
      </div>

      {/* Filter Options */}
      <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200/60 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-1/3">
          <Search className="absolute left-3.5 top-3 w-5 h-5 text-slate-400" />
          <input 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search eye care articles..."
            className="w-full bg-white border border-slate-200 focus:border-emerald-500 rounded-xl pl-11 pr-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 text-slate-800"
          />
        </div>

        <div className="flex flex-wrap gap-2 justify-end w-full md:w-2/3">
          {(['All', 'Eye Care Tips', 'Hospital News', 'Awareness Programs'] as const).map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all ${
                selectedCategory === cat
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Article List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredArticles.map(art => (
          <div 
            key={art.id} 
            className="bg-white rounded-3xl border border-slate-100 overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={art.image} 
                  alt={art.title} 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute bottom-4 left-4 bg-blue-900 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md">
                  {art.category}
                </span>
              </div>

              <div className="p-6 space-y-3">
                <div className="flex items-center text-xs text-slate-400 space-x-4">
                  <span className="flex items-center">
                    <Calendar className="w-3.5 h-3.5 mr-1" />
                    {art.date}
                  </span>
                  <span className="flex items-center">
                    <Clock className="w-3.5 h-3.5 mr-1" />
                    {art.readTime}
                  </span>
                </div>

                <h3 className="font-extrabold text-slate-900 text-base leading-snug hover:text-emerald-600 cursor-pointer" onClick={() => setActiveArticle(art)}>
                  {art.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                  {art.summary}
                </p>
              </div>
            </div>

            <div className="p-6 pt-0 border-t border-slate-50 flex justify-between items-center mt-3">
              <span className="text-2xs text-slate-400 font-semibold flex items-center">
                <User className="w-3.5 h-3.5 mr-1" />
                By {art.author}
              </span>
              <button 
                onClick={() => setActiveArticle(art)}
                className="text-xs font-bold text-emerald-600 hover:text-blue-900 transition-colors inline-flex items-center"
              >
                Read Article
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </button>
            </div>

          </div>
        ))}
      </div>

      {/* Article Full Detail Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl overflow-hidden max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-slate-100 animate-scaleUp">
            
            {/* Modal Image */}
            <div className="h-48 relative overflow-hidden shrink-0">
              <img 
                src={activeArticle.image} 
                alt={activeArticle.title} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <button 
                onClick={() => setActiveArticle(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/50 hover:bg-slate-900 text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-6 space-y-1 text-white">
                <span className="bg-emerald-500 text-slate-950 text-3xs font-extrabold uppercase px-2 py-0.5 rounded-full">
                  {activeArticle.category}
                </span>
                <h4 className="text-lg font-bold truncate pr-12">{activeArticle.title}</h4>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-4 text-slate-700">
              <div className="flex items-center justify-between text-xs text-slate-400 pb-3 border-b border-slate-100">
                <span className="flex items-center">
                  <User className="w-4 h-4 mr-1 text-emerald-600" />
                  Written by: <strong>{activeArticle.author}</strong>
                </span>
                <span>Published on: <strong>{activeArticle.date}</strong> ({activeArticle.readTime})</span>
              </div>

              {/* Main Content Render with basic custom text separation */}
              <div className="text-sm leading-relaxed space-y-4 font-normal whitespace-pre-line text-slate-600">
                {activeArticle.content}
              </div>
            </div>

            {/* Footer */}
            <div className="bg-slate-50 px-6 py-4 border-t border-slate-100 flex justify-end shrink-0">
              <button 
                onClick={() => setActiveArticle(null)}
                className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold cursor-pointer"
              >
                Close Article
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
