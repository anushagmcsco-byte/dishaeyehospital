/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data';
import { Play, Eye, Calendar, Building2, Layers, X } from 'lucide-react';
import { GalleryItem } from '../types';

export const GalleryView: React.FC = () => {
  const [selectedType, setSelectedType] = useState<'All' | 'Photo' | 'Video' | 'Event'>('All');
  const [previewItem, setPreviewItem] = useState<GalleryItem | null>(null);

  const filteredItems = GALLERY_ITEMS.filter(item => {
    return selectedType === 'All' || item.type === selectedType;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 animate-fadeIn pb-24">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase text-emerald-600 tracking-wider">Clinical Environment &amp; Highlights</span>
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Disha Media Gallery</h1>
        <p className="text-sm text-slate-500">Explore our premium robotic laser suites, diagnostic labs, community camps, and annual awareness walk events.</p>
      </div>

      {/* Media Type Tabs */}
      <div className="flex justify-center border-b border-slate-100">
        <div className="flex space-x-6">
          {(['All', 'Photo', 'Video', 'Event'] as const).map(type => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`pb-4 text-sm font-semibold tracking-wide transition-all border-b-2 ${
                selectedType === type
                  ? 'border-emerald-500 text-blue-900'
                  : 'border-transparent text-slate-400 hover:text-slate-600'
              }`}
            >
              {type === 'All' ? 'View All media' : `${type}s`}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of media */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredItems.map(item => (
          <div 
            key={item.id}
            className="group bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 relative cursor-pointer"
            onClick={() => setPreviewItem(item)}
          >
            <div className="h-64 overflow-hidden relative">
              <img 
                src={item.url} 
                alt={item.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                {item.type === 'Video' ? (
                  <div className="w-14 h-14 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                    <Play className="w-6 h-6 fill-slate-950 ml-0.5" />
                  </div>
                ) : (
                  <div className="w-14 h-14 rounded-full bg-blue-900 text-white flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                    <Eye className="w-6 h-6" />
                  </div>
                )}
              </div>

              {/* Tag overlay */}
              <span className="absolute top-4 left-4 bg-slate-900/85 backdrop-blur-xs text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md">
                {item.type}
              </span>
            </div>

            <div className="p-5 flex items-center justify-between border-t border-slate-50">
              <div>
                <h4 className="font-bold text-slate-900 text-sm group-hover:text-emerald-600 transition-colors">{item.title}</h4>
                <p className="text-3xs text-slate-400 font-semibold uppercase tracking-wider mt-1 flex items-center">
                  {item.category === 'Infrastructure' ? (
                    <Building2 className="w-3 h-3 mr-1" />
                  ) : item.category === 'Events' ? (
                    <Calendar className="w-3 h-3 mr-1" />
                  ) : (
                    <Layers className="w-3 h-3 mr-1" />
                  )}
                  {item.category}
                </p>
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* Lightbox Preview Modal */}
      {previewItem && (
        <div className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full flex flex-col items-center space-y-4 animate-scaleUp">
            
            <button 
              onClick={() => setPreviewItem(null)}
              className="absolute -top-12 right-0 p-2 text-white hover:text-emerald-400 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {previewItem.type === 'Video' ? (
              <div className="w-full aspect-video bg-black rounded-2xl overflow-hidden flex flex-col items-center justify-center relative border border-slate-800">
                <img src={previewItem.url} alt="" className="absolute inset-0 w-full h-full object-cover opacity-55" />
                <div className="relative z-10 text-center space-y-3 p-6">
                  <div className="w-16 h-16 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center mx-auto animate-pulse cursor-pointer">
                    <Play className="w-8 h-8 fill-slate-950 ml-0.5" />
                  </div>
                  <p className="font-bold text-white text-base">Streaming Testimonial Clinical Video Case</p>
                  <p className="text-xs text-slate-400">Video streaming simulated. Connection to internal media servers is active.</p>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-2xl p-2 max-h-[80vh] flex flex-col items-center">
                <img 
                  src={previewItem.url} 
                  alt={previewItem.title} 
                  className="rounded-xl max-w-full max-h-[65vh] object-contain"
                />
                <div className="p-4 text-center">
                  <h4 className="font-bold text-slate-900 text-base">{previewItem.title}</h4>
                  <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-semibold">{previewItem.category} Section</p>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
};
