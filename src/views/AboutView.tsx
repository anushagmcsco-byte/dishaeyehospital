/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  History, 
  Target, 
  Compass, 
  Award, 
  ShieldCheck, 
  Users, 
  Activity, 
  MessageSquareQuote,
  Building2 
} from 'lucide-react';

export const AboutView: React.FC = () => {
  const coreValues = [
    { title: 'Compassion', text: 'We touch lives with gentle care, empathy, and absolute warmth.' },
    { title: 'Excellence', text: 'We maintain unmatched clinical rigor, continuous learning, and procedural safety.' },
    { title: 'Transparency', text: 'Honest medical advice, absolute pricing disclosures, and ethical clinical paths.' },
    { title: 'Innovation', text: 'Integrating premium robotic and laser technologies to elevate surgical success rates.' }
  ];

  const managementTeam = [
    { name: 'Dr. Debasish Bhattacharya', role: 'Chairman & Managing Director', bio: 'Founder and visionary behind Disha Eye Hospitals, a pioneer in micro-incision cataract surgeries in Eastern India.' },
    { name: 'Dr. Samar K. Basak', role: 'Clinical Director - Cornea Division', bio: 'Distinguished corneal transplant specialist with numerous academic fellowships and research publications.' },
    { name: 'Mr. Pradipta Bhattacharya', role: 'Chief Executive Officer', bio: 'Oversight of operational workflows, digital transformation, and strategic clinical expansion programs.' },
    { name: 'Dr. Joyita Das', role: 'Head - Pediatric & Squint Services', bio: 'Leads pediatric outreach and surgical camps ensuring clinical standard standardization.' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 animate-fadeIn pb-20">
      
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase text-emerald-600 tracking-wider">About Our Institution</span>
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Our History, Purpose &amp; Promise</h1>
        <p className="text-base text-slate-500">Learn about our humble beginnings, institutional pillars, and how we deliver world-class eye care Daily.</p>
      </div>

      {/* Chairman Message */}
      <section className="bg-slate-950 text-white rounded-3xl overflow-hidden shadow-xl border border-slate-900">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-8 sm:p-12 items-center">
          <div className="lg:col-span-4 flex flex-col items-center text-center">
            <img 
              src="https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400" 
              alt="Dr. Debasish Bhattacharya, Chairman" 
              className="w-48 h-48 rounded-2xl object-cover border-4 border-emerald-500/30"
            />
            <h3 className="font-bold text-lg mt-4 text-white">Dr. Debasish Bhattacharya</h3>
            <span className="text-xs text-emerald-400 font-semibold tracking-wide">Chairman &amp; Founder MD</span>
          </div>

          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-start">
              <MessageSquareQuote className="w-8 h-8 text-emerald-400 shrink-0 mr-3 opacity-60" />
              <div className="space-y-4">
                <h4 className="text-xl font-bold text-white tracking-tight">Chairman&apos;s Message</h4>
                <p className="text-slate-300 text-sm leading-relaxed italic">
                  &ldquo;When we laid the first brick of Disha in 1997, our goal was simple yet profound: no individual should suffer vision loss simply due to lack of accessible clinical infrastructure or high pricing barriers. For over 25 years, our medical board has prioritized clinical excellence and ethical pathways above all else. Today, we stand proud as a trusted name because our patients know that at Disha, they are not just numbers — they are part of our family.&rdquo;
                </p>
                <p className="text-xs text-slate-400 font-medium">
                  — MBBS, MS (Ophthalmology), FRCS (London)
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* History, Vision, Mission */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* History */}
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-xs space-y-4 hover:border-blue-900/10 transition-all">
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-900 flex items-center justify-center">
            <History className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Our History</h3>
          <p className="text-sm text-slate-500 leading-relaxed">
            Starting with a solitary single-chair refraction setup in Barrackpore, West Bengal in 1997, Disha has expanded steadily. By importing cutting-edge surgical suites and deploying specialized doctor teams, we have created Eastern India&apos;s premier ophthalmic diagnostic and treatment hub.
          </p>
        </div>

        {/* Vision */}
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-xs space-y-4 hover:border-emerald-500/10 transition-all">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <Target className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Our Vision</h3>
          <p className="text-sm text-slate-500 leading-relaxed">
            To be recognized globally as the center of excellence in eye care, creating state-of-the-art diagnostic protocols, supporting rural screening drives, and executing complex surgeries with unmatched precision and affordability.
          </p>
        </div>

        {/* Mission */}
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-xs space-y-4 hover:border-emerald-500/10 transition-all">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <Compass className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Our Mission</h3>
          <p className="text-sm text-slate-500 leading-relaxed">
            To deliver highest-quality, patient-centric eye treatments utilizing continuous technical innovation, absolute compassion, rigorous medical safety standards, and robust training for clinical and support staff.
          </p>
        </div>

      </section>

      {/* Core Values */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-900 text-center">Our Core Values</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {coreValues.map((val, i) => (
            <div key={i} className="bg-slate-50 rounded-xl p-5 border border-slate-100 space-y-2">
              <span className="text-emerald-600 font-bold text-xs uppercase tracking-wide">Pillar {i+1}</span>
              <h4 className="font-bold text-slate-900 text-base">{val.title}</h4>
              <p className="text-xs text-slate-500 leading-relaxed">{val.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Management Team */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-slate-900">Our Management Team</h2>
          <p className="text-sm text-slate-500">The healthcare leaders driving clinical standardizations and administrative focus.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {managementTeam.map((m, i) => (
            <div key={i} className="bg-white border border-slate-100 rounded-xl p-6 text-center space-y-3 shadow-2xs hover:shadow-xs transition-shadow">
              <div className="w-16 h-16 rounded-full bg-blue-50 text-blue-950 font-bold flex items-center justify-center mx-auto text-xl shadow-xs">
                {m.name.split(' ')[1]?.[0] || 'D'}{m.name.split(' ')[2]?.[0] || ''}
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-base">{m.name}</h4>
                <span className="text-xs font-semibold text-emerald-600 uppercase tracking-wider">{m.role}</span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">{m.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Infrastructure, Awards, Accreditation */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Infrastructure */}
        <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 space-y-4">
          <div className="flex items-center space-x-3 text-slate-900">
            <Building2 className="w-5 h-5 text-emerald-600" />
            <h3 className="font-bold text-lg">Infrastructure</h3>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Our surgical suites feature advanced robotic laser solutions including the Alcon LenSx for Cataract and WaveLight EX500 Excimer Laser for Contoura vision surgeries. Diagnostic blocks include high-definition Optical Coherence Tomography (OCT), Heidelberg Spectralis imaging, and automated Humphrey Visual Field perimeters.
          </p>
          <ul className="text-[11px] text-slate-500 space-y-1.5 pt-2">
            <li>• 12+ Specialized Surgical Theaters</li>
            <li>• High-definition Digital Slit Lamps</li>
            <li>• Fully computerized clinical EMR servers</li>
          </ul>
        </div>

        {/* Awards */}
        <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 space-y-4">
          <div className="flex items-center space-x-3 text-slate-900">
            <Award className="w-5 h-5 text-emerald-600" />
            <h3 className="font-bold text-lg">Awards &amp; Laurels</h3>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Disha is continuously honored for clinical contributions:
          </p>
          <div className="space-y-3 pt-2">
            <div className="border-l-2 border-emerald-500 pl-3">
              <h4 className="text-xs font-bold text-slate-800">Best Eye Care Chain, West Bengal (2024 &amp; 2025)</h4>
              <p className="text-[10px] text-slate-400">Awarded for healthcare consistency and rural medical camps.</p>
            </div>
            <div className="border-l-2 border-emerald-500 pl-3">
              <h4 className="text-xs font-bold text-slate-800">Healthcare Leadership Award (2023)</h4>
              <p className="text-[10px] text-slate-400">Honored for ethical pricing compliance in advanced laser surgeries.</p>
            </div>
          </div>
        </div>

        {/* Accreditations */}
        <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 space-y-4">
          <div className="flex items-center space-x-3 text-slate-900">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <h3 className="font-bold text-lg">Accreditations</h3>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Our systems conform strictly to global medical protocols and compliance parameters.
          </p>
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="bg-white rounded-lg p-3 border border-slate-200/60 text-center">
              <span className="block text-xs font-bold text-blue-900">NABH</span>
              <p className="text-[9px] text-slate-400 mt-1">National Accreditation Board for Hospitals</p>
            </div>
            <div className="bg-white rounded-lg p-3 border border-slate-200/60 text-center">
              <span className="block text-xs font-bold text-blue-900">NABL</span>
              <p className="text-[9px] text-slate-400 mt-1">National Accreditation Board for Labs</p>
            </div>
            <div className="bg-white rounded-lg p-3 border border-slate-200/60 text-center">
              <span className="block text-xs font-bold text-blue-900">ISO 9001</span>
              <p className="text-[9px] text-slate-400 mt-1">Quality Management Systems Certifications</p>
            </div>
            <div className="bg-white rounded-lg p-3 border border-slate-200/60 text-center">
              <span className="block text-xs font-bold text-blue-900">NPCB</span>
              <p className="text-[9px] text-slate-400 mt-1">National Program for Control of Blindness Partner</p>
            </div>
          </div>
        </div>

      </section>

    </div>
  );
};
