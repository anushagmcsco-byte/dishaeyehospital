/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useHospital } from '../context/HospitalContext';
import { Search, Calendar, Star, MapPin, Award, Check } from 'lucide-react';

interface DoctorsViewProps {
  setCurrentTab: (tab: string) => void;
}

export const DoctorsView: React.FC<DoctorsViewProps> = ({ setCurrentTab }) => {
  const { doctors, branches } = useHospital();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');

  // Collect all specialties for filtering
  const specialties = ['All', ...Array.from(new Set(doctors.map(d => d.specialization)))];

  const filteredDoctors = doctors.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          doc.qualification.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpecialty = selectedSpecialty === 'All' || doc.specialization === selectedSpecialty;
    return matchesSearch && matchesSpecialty;
  });

  const getBranchName = (branchId: string) => {
    return branches.find(b => b.id === branchId)?.name || 'Main Branch';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 animate-fadeIn pb-24">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase text-emerald-600 tracking-wider">Ophthalmologists Registry</span>
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Our Specialist Doctors</h1>
        <p className="text-sm text-slate-500">Book direct consultations with West Bengal&apos;s leading board-certified clinical eye specialists.</p>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200/60 flex flex-col md:flex-row gap-4 items-center justify-between">
        
        {/* Search */}
        <div className="relative w-full md:w-1/3">
          <Search className="absolute left-3.5 top-3 w-5 h-5 text-slate-400" />
          <input 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by Doctor Name or Degree..."
            className="w-full bg-white border border-slate-200 focus:border-emerald-500 rounded-xl pl-11 pr-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 text-slate-800"
          />
        </div>

        {/* Specialty Pills */}
        <div className="w-full md:w-2/3 flex flex-wrap gap-2 justify-end">
          {specialties.map(spec => (
            <button
              key={spec}
              onClick={() => setSelectedSpecialty(spec)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all ${
                selectedSpecialty === spec
                  ? 'bg-blue-900 text-white shadow-xs'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {spec}
            </button>
          ))}
        </div>

      </div>

      {/* Doctor Cards */}
      {filteredDoctors.length === 0 ? (
        <div className="text-center py-16 bg-slate-50 rounded-2xl border border-slate-100 space-y-3">
          <p className="text-slate-500 font-medium">No eye specialists found matching your search.</p>
          <button 
            onClick={() => { setSearchQuery(''); setSelectedSpecialty('All'); }} 
            className="text-xs text-emerald-600 font-bold underline hover:text-blue-900"
          >
            Clear Search Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDoctors.map(doc => (
            <div 
              key={doc.id} 
              className="bg-white rounded-3xl border border-slate-100 overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              id={`doctor-card-${doc.id}`}
            >
              <div>
                {/* Doctor Head Photo */}
                <div className="h-64 overflow-hidden relative bg-slate-50">
                  <img 
                    src={doc.image} 
                    alt={doc.name} 
                    className="w-full h-full object-cover object-top"
                  />
                  <span className="absolute bottom-4 left-4 bg-emerald-500 text-slate-950 text-2xs font-extrabold uppercase px-2.5 py-0.5 rounded-full shadow-sm">
                    {doc.specialization}
                  </span>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-lg flex items-center text-xs font-bold text-slate-800 shadow-sm space-x-1">
                    <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                    <span>{doc.rating}</span>
                  </div>
                </div>

                {/* Info block */}
                <div className="p-6 space-y-4">
                  <div className="space-y-1">
                    <h3 className="font-extrabold text-slate-900 text-lg leading-snug">{doc.name}</h3>
                    <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">{doc.qualification}</p>
                  </div>

                  <div className="space-y-2 text-xs text-slate-600 border-t border-b border-slate-50 py-3">
                    <div className="flex items-center">
                      <Award className="w-4 h-4 text-emerald-600 mr-2 shrink-0" />
                      <span>Experience: <strong>{doc.experience} Years</strong> in advanced ophthalmology</span>
                    </div>
                    <div className="flex items-start">
                      <MapPin className="w-4 h-4 text-emerald-600 mr-2 shrink-0 mt-0.5" />
                      <span>Primary Base: <strong>{getBranchName(doc.branchId)}</strong></span>
                    </div>
                  </div>

                  {/* Availability Schedule List */}
                  <div className="space-y-2">
                    <span className="block text-2xs font-bold uppercase text-slate-400 tracking-wider">Clinical Availability Schedule:</span>
                    <div className="grid grid-cols-1 gap-1">
                      {doc.availability.map((sched, sIdx) => (
                        <div key={sIdx} className="bg-slate-50 border border-slate-100 rounded-lg px-3 py-1.5 text-xs text-slate-600 flex items-center justify-between">
                          <span className="font-semibold text-slate-800">{sched.split(' ')[0]}</span>
                          <span className="text-slate-500">{sched.split(' ').slice(1).join(' ')}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Book Appointment trigger */}
              <div className="p-6 pt-0">
                <button 
                  onClick={() => {
                    setCurrentTab('home');
                    setTimeout(() => {
                      const element = document.getElementById('appointment-booking-section');
                      element?.scrollIntoView({ behavior: 'smooth' });
                    }, 200);
                  }}
                  className="w-full py-2.5 bg-blue-950 hover:bg-emerald-600 text-white hover:text-slate-950 font-bold rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Book consultation
                </button>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
};
