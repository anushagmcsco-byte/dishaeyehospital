/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Eye, 
  Zap, 
  Activity, 
  Shield, 
  Sparkles, 
  Heart, 
  Droplet, 
  Glasses, 
  Disc, 
  ShieldAlert, 
  CheckCircle2, 
  ArrowRight 
} from 'lucide-react';

interface ServicesViewProps {
  setCurrentTab: (tab: string) => void;
}

export const ServicesView: React.FC<ServicesViewProps> = ({ setCurrentTab }) => {
  const allServices = [
    {
      id: 's-cataract',
      title: 'Cataract Surgery',
      tagline: 'Stitchless, Painless, Immediate Micro-Incision',
      description: 'Cataract is the clouding of the natural lens, mostly associated with aging. Disha provides premium Micro-Incision Cataract Surgery (MICS) with advanced foldable intraocular lens (IOL) implants. Phacoemulsification technology permits sutureless self-healing incisions.',
      benefits: [
        '10-minute outpatient procedure (no hospital stay required).',
        'Stitchless, injectionless, and completely painless eye surgery.',
        'Premium IOL options: Monofocal, Toric (astigmatism correction), and Multifocal (freedom from reading glasses).',
        'LenSx Robotic laser-assisted cataract options for high-precision accuracy.'
      ],
      icon: <Eye className="w-8 h-8 text-emerald-600" />
    },
    {
      id: 's-lasik',
      title: 'LASIK Surgery',
      tagline: 'Permanent Freedom From Glasses & Contact Lenses',
      description: 'Get rid of spectacles permanently. Disha provides customized Bladeless Contoura Vision and Femto-LASIK procedures utilizing high-speed excimer lasers to correct myopia, hyperopia, and astigmatism.',
      benefits: [
        'Safe, computer-controlled custom laser treatment.',
        'Immediate visual improvement within a few hours.',
        'Contoura Vision maps 22,000 elevation points on the cornea for ultra-sharp HD vision.',
        'Pain-free recovery with minimal downtime.'
      ],
      icon: <Zap className="w-8 h-8 text-emerald-600" />
    },
    {
      id: 's-retina',
      title: 'Retina Care',
      tagline: 'Vitreoretinal Diagnostics & Surgical Operations',
      description: 'Diseases of the retina like Diabetic Retinopathy, Age-related Macular Degeneration (ARMD), and Retinal Detachments can cause irreversible vision loss if untreated. We house Eastern India&apos;s leading retina center.',
      benefits: [
        'High-speed digital vitrectomy machines.',
        'Advanced diagnostics: Spectral Domain Optical Coherence Tomography (OCT) & FFA.',
        'Intravitreal anti-VEGF injections and customized retinal laser photocoagulation.',
        'Micro-incision Vitrectomy Surgery (MIVS) for rapid healing.'
      ],
      icon: <Activity className="w-8 h-8 text-emerald-600" />
    },
    {
      id: 's-cornea',
      title: 'Cornea Care',
      tagline: 'Corneal Transplantation & Structural Keratoconus Treatment',
      description: 'The cornea is the eye&apos;s clear protective outer window. Disha provides comprehensive treatments for corneal ulcers, dystrophies, and keratoconus, supported by our state-of-the-art certified Eye Bank.',
      benefits: [
        'Full and partial thickness Corneal Transplants (DALK, DSEK, DMEK).',
        'Collagen Cross-Linking (C3R) to arrest progressive Keratoconus.',
        'Amniotic membrane transplants for non-healing corneal defects.',
        'Certified local eye bank enabling rapid cornea donor handlings.'
      ],
      icon: <Shield className="w-8 h-8 text-emerald-600" />
    },
    {
      id: 's-glaucoma',
      title: 'Glaucoma Treatment',
      tagline: 'Early Detection & Prevention of Ocular Nerve damage',
      description: 'Often called the "silent thief of sight", glaucoma damages the optic nerve due to high intraocular pressure. Early screen detection is the only shield to prevent irreversible vision loss.',
      benefits: [
        'Computerized automated Humphrey Perimetry for visual field tracking.',
        'Goldmann Applanation Tonometer & non-contact air puff IOP screens.',
        'YAG Laser Iridotomy & selective laser trabeculoplasty (SLT).',
        'Advanced surgical filtrations: Trabeculectomy and glaucoma drainage devices.'
      ],
      icon: <Sparkles className="w-8 h-8 text-emerald-600" />
    },
    {
      id: 's-pediatric',
      title: 'Pediatric Ophthalmology',
      tagline: 'Specialized eye care for children, strabismus, and lazy eyes',
      description: 'Children require specialized eye care as their ocular systems are still developing. Our child-friendly clinic monitors and corrects squint, amblyopia (lazy eye), and refractive errors.',
      benefits: [
        'Non-invasive squint correction surgical & orthoptic muscle exercise therapy.',
        'Amblyopia patching protocols and customized lens setups.',
        'Congenital cataract removal with specialized pediatric intraocular lens.',
        'Digital vision assessment toys for toddler screenings.'
      ],
      icon: <Heart className="w-8 h-8 text-emerald-600" />
    },
    {
      id: 's-dryeye',
      title: 'Dry Eye Treatment',
      tagline: 'Advanced Diagnostic & Tear Film Rehabilitation Spa',
      description: 'Chronic dry eyes are rising due to heavy screen usage, air-conditioned rooms, and aging. Disha runs a dedicated Dry Eye Clinic offering modern clinical tear-film replenishment.',
      benefits: [
        'Ocular surface analyzers to diagnose lipid layer deficiencies.',
        'LipiFlow thermal pulsation and Intense Pulsed Light (IPL) treatments.',
        'Punctal plugs to conserve natural ocular tear films.',
        'Customized artificial tear drop prescriptions and therapeutic lid hygiene.'
      ],
      icon: <Droplet className="w-8 h-8 text-emerald-600" />
    },
    {
      id: 's-optical',
      title: 'Optical Services',
      tagline: 'State-of-the-art Computerized Refractions & Eyewears',
      description: 'Disha Eye Hospital has integrated modern, computerized, in-house optical stores offering digitized precision eye measurements and custom frame fittings.',
      benefits: [
        'Digitized computer-assisted subjective and objective refractions.',
        'Over 1,000+ elegant designer frames, high durability sports eyewear, and safety frames.',
        'Premium lenses: Single-vision, anti-glare, blue-light blockers, and progressives.',
        'Accurate PD (Pupillary Distance) measuring for multi-focal lens alignment.'
      ],
      icon: <Glasses className="w-8 h-8 text-emerald-600" />
    },
    {
      id: 's-contactlens',
      title: 'Contact Lens Services',
      tagline: 'Standard, Multifocal & Specialized Rigid Gas Permeable Lenses',
      description: 'For cosmetic reasons or active lifestyles, contact lenses offer superb comfort and wide field views. We provide customized fitting sessions for standard and complex corneas.',
      benefits: [
        'Clinical trials for disposable daily, weekly, and monthly soft lenses.',
        'Toric lens fittings to correct astigmatism errors.',
        'Specialized Rigid Gas Permeable (RGP) and Scleral contact lenses for Keratoconus.',
        'Detailed safety handling, insertion/removal training sessions.'
      ],
      icon: <Disc className="w-8 h-8 text-emerald-600" />
    },
    {
      id: 's-trauma',
      title: 'Eye Trauma Care',
      tagline: '24/7 Emergency Micro-reconstruction & Trauma Services',
      description: 'Eye injuries require immediate specialized care to salvage sight. Our emergency ocular trauma unit provides round-the-clock expert surgeons and dedicated theatres.',
      benefits: [
        'Surgical management of corneal and scleral tears/ruptures.',
        'Emergency removal of intraocular foreign bodies using specialized eye magnets.',
        'Chemical burn neutralization, therapeutic flushing, and amniotic dressings.',
        'Complex oculoplastic reconstruction of damaged eye lids and structures.'
      ],
      icon: <ShieldAlert className="w-8 h-8 text-emerald-600" />
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 animate-fadeIn pb-24">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase text-emerald-600 tracking-wider">Clinical Specialities</span>
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Comprehensive Eye Care Services</h1>
        <p className="text-base text-slate-500">Discover our 10 specialized treatment divisions delivering outstanding ocular diagnostics and operations.</p>
      </div>

      {/* Services List Grid */}
      <div className="space-y-12">
        {allServices.map((service, index) => (
          <div 
            key={service.id} 
            className={`bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-xs hover:shadow-md transition-shadow p-6 sm:p-8 flex flex-col lg:flex-row gap-8 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
            id={`service-card-${service.id}`}
          >
            {/* Visual Icon and graphic */}
            <div className="w-full lg:w-1/3 flex flex-col items-center justify-center bg-slate-50 p-8 rounded-2xl border border-slate-100 shrink-0">
              <div className="w-16 h-16 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-700 mb-4 shadow-sm">
                {service.icon}
              </div>
              <span className="text-slate-400 text-3xs font-bold uppercase tracking-wider mb-1">Disha Ophthalmology Department</span>
              <h3 className="text-xl font-extrabold text-slate-900 text-center">{service.title}</h3>
              <span className="text-emerald-600 text-xs font-semibold text-center mt-1 leading-snug">{service.tagline}</span>
            </div>

            {/* Description and Benefits */}
            <div className="flex-1 space-y-4">
              <p className="text-slate-600 text-sm leading-relaxed">
                {service.description}
              </p>
              
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-950 uppercase tracking-wider">Key Benefits &amp; Technical Highlights:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {service.benefits.map((benefit, bIdx) => (
                    <div key={bIdx} className="flex items-start space-x-2 text-xs text-slate-600 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Booking CTA */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Accredited by NABH Quality Boards</span>
                <button 
                  onClick={() => {
                    setCurrentTab('home');
                    setTimeout(() => {
                      const element = document.getElementById('appointment-booking-section');
                      element?.scrollIntoView({ behavior: 'smooth' });
                    }, 200);
                  }}
                  className="inline-flex items-center px-4 py-2 bg-slate-900 hover:bg-emerald-600 text-white font-bold rounded-lg text-xs transition-colors cursor-pointer"
                >
                  Book Department Consultation
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
