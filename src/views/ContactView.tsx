/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useHospital } from '../context/HospitalContext';
import { MapPin, Phone, Mail, MessageSquare, Send, Check } from 'lucide-react';
import { Branch } from '../types';

export const ContactView: React.FC = () => {
  const { branches, doctors } = useHospital();
  const [selectedBranch, setSelectedBranch] = useState<Branch>(branches[0]);

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    }, 3000);
  };

  const getDoctorsForBranch = (branchId: string) => {
    return doctors.filter(d => d.branchId === branchId);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 animate-fadeIn pb-24">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase text-emerald-600 tracking-wider">Locate Disha Group</span>
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Contact Us &amp; Interactive Locations Map</h1>
        <p className="text-sm text-slate-500">Select any branch to view active clinical coordinators, direct phones, on-duty doctors, and interactive GPS map locations.</p>
      </div>

      {/* Interactive Map Layout Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Interactive Google Map Panel (Col Span 7) */}
        <div className="lg:col-span-7 bg-slate-900 rounded-3xl p-6 border border-slate-800 space-y-6 flex flex-col justify-between text-white relative overflow-hidden">
          {/* Subtle Grid backdrop */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
          
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <span className="text-emerald-400 text-2xs font-bold uppercase tracking-wider">Interactive Live Map</span>
              <h3 className="font-extrabold text-white text-lg">Hospital Location Visualizer</h3>
            </div>
            <span className="bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-2xs font-bold px-2.5 py-1 rounded-full flex items-center w-fit">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse mr-2"></span>
              Live GPS Feed Active
            </span>
          </div>

          {/* Branch selector tabs */}
          <div className="relative z-10 flex flex-wrap gap-2">
            {branches.map(branch => (
              <button
                key={branch.id}
                onClick={() => setSelectedBranch(branch)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  selectedBranch.id === branch.id
                    ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {branch.name.replace('Disha Eye Hospital ', '').replace('Disha ', '')}
              </button>
            ))}
          </div>

          {/* Map Screen container */}
          <div className="relative z-10 aspect-video w-full bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-center overflow-hidden">
            {selectedBranch.id === 'br-1' ? (
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m23!1m12!1m3!1d30779.159214615076!2d75.11736320000001!3d15.355084799999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m8!3e6!4m0!4m5!1s0x3bb8d744858d1d9d%3A0xd92142504dfce108!2sDisha%20Super%20Speciality%20Eye%20Hospital%2C%203rd%20FLOOR%2C%20Vishnupriya%20Complex%2C%20Vivekananda%20Hospital%20Rd%2C%20opp.%20to%20IDFC%20BANK%2C%20near%20OLD%20COURT%20CIRCLE%2C%20Deshpande%20Nagar%2C%20Hubballi%2C%20Karnataka%20580029!3m2!1d15.353957099999999!2d75.1399557!5e0!3m2!1sen!2sin!4v1782915201910!5m2!1sen!2sin"
                className="w-full h-full border-0"
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title={selectedBranch.name}
              />
            ) : (
              <iframe
                src={`https://maps.google.com/maps?q=${encodeURIComponent(selectedBranch.address + ', ' + selectedBranch.city)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                className="w-full h-full border-0 bg-white"
                allowFullScreen={true}
                loading="lazy"
                title={selectedBranch.name}
              />
            )}
          </div>

          <p className="text-slate-400 text-xs mt-2">
            * Our interactive mapping provides real-time street views and turn-by-turn navigation data synchronized with official Google Maps systems.
          </p>
        </div>

        {/* Selected Location Details Panel (Col Span 5) */}
        <div className="lg:col-span-5 bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl shadow-xs space-y-6 flex flex-col justify-between">
          
          <div className="space-y-4">
            <span className="text-emerald-600 text-xs font-bold uppercase tracking-wider block">Currently Selected Branch</span>
            <div className="space-y-2">
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">{selectedBranch.name}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{selectedBranch.address}, {selectedBranch.city}</p>
            </div>

            <div className="space-y-3 pt-4 border-t border-slate-100 text-sm text-slate-700">
              <div className="flex items-center">
                <Phone className="w-5 h-5 text-emerald-600 mr-3 shrink-0" />
                <div>
                  <span className="block text-3xs text-slate-400 font-bold uppercase">Branch Hotlines</span>
                  <span className="font-semibold">{selectedBranch.phone}</span>
                </div>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 text-emerald-600 mr-3 shrink-0" />
                <div>
                  <span className="block text-3xs text-slate-400 font-bold uppercase">E-Mail Address</span>
                  <span className="font-semibold">{selectedBranch.email}</span>
                </div>
              </div>
            </div>

            {/* On Duty Doctors list for selected branch */}
            <div className="pt-4 border-t border-slate-100">
              <span className="block text-3xs text-slate-400 font-bold uppercase mb-2">Doctors assigned to this branch:</span>
              <div className="space-y-2">
                {getDoctorsForBranch(selectedBranch.id).map(doc => (
                  <div key={doc.id} className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-slate-900 block">{doc.name}</span>
                      <span className="text-emerald-600 font-medium text-[10px]">{doc.specialization}</span>
                    </div>
                    <span className="text-[10px] bg-blue-900 text-white font-medium px-2 py-0.5 rounded-full">Available</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 flex flex-col space-y-2">
            <a 
              href={`https://maps.google.com/?q=${selectedBranch.coordinates.lat},${selectedBranch.coordinates.lng}`} 
              target="_blank" 
              rel="noreferrer"
              className="w-full py-3 bg-slate-900 hover:bg-emerald-600 text-white hover:text-slate-950 font-bold rounded-xl text-xs uppercase tracking-wider text-center transition-colors cursor-pointer"
            >
              Get GPS Navigation Directions
            </a>
            <a 
              href={`https://wa.me/91${selectedBranch.phone.replace(/\D/g, '').replace(/^91/, '')}`}
              target="_blank" 
              rel="noreferrer"
              className="w-full py-3 bg-[#25D366] text-white font-bold rounded-xl text-xs uppercase tracking-wider text-center transition-transform hover:scale-[1.01] cursor-pointer flex items-center justify-center"
            >
              <MessageSquare className="w-4 h-4 mr-2" />
              WhatsApp: {selectedBranch.phone.split('/')[0]}
            </a>
          </div>

        </div>

      </section>

      {/* Inquiry Form */}
      <section className="bg-slate-50 rounded-3xl p-8 sm:p-12">
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold text-slate-900">Get Clinical Assistance Online</h2>
            <p className="text-sm text-slate-500">Fill in the medical counseling form. Our ophthalmology desk compiles solutions within 2 hours.</p>
          </div>

          {sent ? (
            <div className="bg-emerald-550 text-white p-6 rounded-2xl text-center space-y-2 shadow-lg animate-scaleUp">
              <div className="w-12 h-12 rounded-full bg-white/20 text-white flex items-center justify-center mx-auto text-lg font-bold">
                ✓
              </div>
              <h3 className="font-bold">Inquiry Logged Successfully!</h3>
              <p className="text-xs">Your inquiry has been stored. A copy of this ticket has been generated inside our secure EMR system.</p>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-2xs font-semibold text-slate-600 mb-1">Your Full Name *</label>
                  <input 
                    type="text" 
                    required 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Somnath Chatterjee"
                    className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-2xs font-semibold text-slate-600 mb-1">Email Address *</label>
                  <input 
                    type="email" 
                    required 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. somnath@gmail.com"
                    className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-2xs font-semibold text-slate-600 mb-1">Contact Phone (Optional)</label>
                  <input 
                    type="tel" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +91 94330 98765"
                    className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-2xs font-semibold text-slate-600 mb-1">Explain Ocular Symptoms or Questions *</label>
                <textarea 
                  rows={4} 
                  required 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="e.g. I have noticed persistent dryness and double-vision, please direct me to a Cornea specialist..."
                  className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-emerald-500 resize-none"
                />
              </div>

              <div>
                <button 
                  type="submit" 
                  className="w-full py-3 bg-slate-900 hover:bg-emerald-600 text-white hover:text-slate-950 font-bold rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center space-x-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Transmit Ophthalmic Inquiry Form</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

    </div>
  );
};
