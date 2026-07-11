/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useHospital } from '../context/HospitalContext';
import { BRANCHES, INSURANCE_PARTNERS } from '../data';
import { 
  Calculator, 
  HelpCircle, 
  ShieldCheck, 
  FileText, 
  Info, 
  Printer, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  Coins, 
  MapPin, 
  TrendingUp, 
  Clock, 
  ChevronRight,
  ShieldAlert,
  ArrowRight,
  BookmarkCheck,
  Stethoscope
} from 'lucide-react';

interface CostItem {
  name: string;
  amount: number;
  category: 'Surgery' | 'Lens/Material' | 'Hospital/OT' | 'Diagnostics' | 'Consumables';
}

export const CostCalculatorView: React.FC = () => {
  const { addAuditLog, addNotification } = useHospital();

  // Step state
  const [activeStep, setActiveStep] = useState<number>(1);
  
  // Selection states
  const [selectedTreatment, setSelectedTreatment] = useState<string>('cataract');
  const [selectedLensType, setSelectedLensType] = useState<string>('imported-monofocal');
  const [selectedMethod, setSelectedMethod] = useState<string>('phaco-standard');
  const [selectedLasikTech, setSelectedLasikTech] = useState<string>('femto-lasik');
  const [selectedRetinaProc, setSelectedRetinaProc] = useState<string>('vitrectomy-23g');
  const [selectedGlaucomaProc, setSelectedGlaucomaProc] = useState<string>('trabeculectomy');
  const [selectedCorneaProc, setSelectedCorneaProc] = useState<string>('c3r-keratoconus');
  
  const [selectedBranch, setSelectedBranch] = useState<string>('br-1');
  const [roomCategory, setRoomCategory] = useState<string>('semi-private');
  const [hasInsurance, setHasInsurance] = useState<boolean>(false);
  const [insuranceProvider, setInsuranceProvider] = useState<string>(INSURANCE_PARTNERS[0]?.name || '');
  const [coPayPercentage, setCoPayPercentage] = useState<number>(10); // 10% co-payment typical

  // Booking states
  const [isBooked, setIsBooked] = useState<boolean>(false);
  const [bookingName, setBookingName] = useState<string>('');
  const [bookingPhone, setBookingPhone] = useState<string>('');
  const [bookingEmail, setBookingEmail] = useState<string>('');
  const [preferredDate, setPreferredDate] = useState<string>('');

  // Diagnostic checklist states
  const [includePreOpScans, setIncludePreOpScans] = useState<boolean>(true);
  const [includePostOpKit, setIncludePostOpKit] = useState<boolean>(true);

  // Scroll to top on step change
  useEffect(() => {
    const el = document.getElementById('calculator-main-container');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [activeStep, selectedTreatment]);

  // Log calculation view
  useEffect(() => {
    addAuditLog('System', 'System', 'Opened Eye Surgery Cost Calculator view.');
  }, []);

  // Treatment definitions with detailed sub-pricing
  const TREATMENTS = [
    {
      id: 'cataract',
      name: 'Cataract Micro-Surgery (MICS)',
      shortDesc: 'Stitchless, injectionless micro-incision Phacoemulsification surgery with foldable lens.',
      basePrice: 16500,
      icon: '👁️',
      info: 'Our highly advanced cataract surgery replaces the clouded natural lens with a premium artificial Intraocular Lens (IOL).'
    },
    {
      id: 'lasik',
      name: 'LASIK Refractive Correction',
      shortDesc: 'Permanent spectacle removal using state-of-the-art customizable lasers.',
      basePrice: 32000,
      icon: '⚡',
      info: 'Correct Myopia, Hyperopia, and Astigmatism permanently using customized laser ablation technologies.'
    },
    {
      id: 'retina',
      name: 'Vitreo-Retina Care & Surgery',
      shortDesc: 'Treatment for diabetic retinopathy, retinal detachment, or macular holes.',
      basePrice: 22000,
      icon: '🕸️',
      info: 'Comprehensive treatments combining micro-surgical vitrectomy or advanced biological intravitreal implants.'
    },
    {
      id: 'glaucoma',
      name: 'Glaucoma Management & Surgery',
      shortDesc: 'Reduce elevated intraocular pressure to secure and preserve visual nerve fibers.',
      basePrice: 15000,
      icon: '🛡️',
      info: 'Manage the "silent thief of sight" using precise micro-trabeculectomy drainage channels or laser iridotomy.'
    },
    {
      id: 'cornea',
      name: 'Cornea Care & C3R Treatment',
      shortDesc: 'Cross-linking (C3R) for keratoconus stabilization or transplant surgeries.',
      basePrice: 18000,
      icon: '💎',
      info: 'Strengthen weak corneal collagen fibrils or undergo advanced donor corneal graft replacements.'
    }
  ];

  // Intraocular Lens (IOL) Options
  const LENS_OPTIONS = [
    {
      id: 'indian-monofocal',
      name: 'Indian Foldable Monofocal',
      desc: 'Provides excellent, crisp distance vision. Will require reading glasses for close-up tasks.',
      price: 0, // Additive to base price
      brand: 'Appasamy / Biotech India',
      rating: '⭐⭐⭐⭐'
    },
    {
      id: 'imported-monofocal',
      name: 'Imported Hydrophobic Monofocal',
      desc: 'Premium imported foldable lens with UV shield. Highly resistant to posterior capsular opacification (PCO).',
      price: 8500,
      brand: 'Johnson & Johnson Sensar / Alcon AcrySof',
      rating: '⭐⭐⭐⭐⭐'
    },
    {
      id: 'bifocal-multifocal',
      name: 'Advanced Bifocal / Multifocal',
      desc: 'Designed to offer vision at multiple focal points (Distance and Near), eliminating dependency on specs in 90% of activities.',
      price: 24000,
      brand: 'Alcon AcrySof IQ Restor / Tecnis Multifocal',
      rating: '⭐⭐⭐⭐⭐'
    },
    {
      id: 'trifocal-premium',
      name: 'Premium Tri-Focal Lens',
      desc: 'Top-tier lens providing superb vision at three distances: Near (reading), Intermediate (computer/dashboard), and Distance.',
      price: 48000,
      brand: 'Alcon PanOptix / Zeiss AT LISA',
      rating: '⭐⭐⭐⭐⭐'
    },
    {
      id: 'edof-extended-depth',
      name: 'EDoF (Extended Depth of Focus)',
      desc: 'Elongated single focal point delivering seamless, natural continuous vision across intermediate and far ranges with reduced glare/halos at night.',
      price: 38000,
      brand: 'Alcon Vivity / Johnson & Johnson Symfony',
      rating: '⭐⭐⭐⭐⭐'
    },
    {
      id: 'toric-astigmatism',
      name: 'Toric (Astigmatism Correcting)',
      desc: 'Premium monofocal lens customized to correct pre-existing high corneal cylinder astigmatism, making outdoor distance vision perfectly sharp.',
      price: 19500,
      brand: 'Alcon AcrySof IQ Toric',
      rating: '⭐⭐⭐⭐⭐'
    }
  ];

  // Cataract Methods
  const CATARACT_METHODS = [
    {
      id: 'phaco-standard',
      name: 'Micro-Incision Phaco (MICS) - Standard',
      desc: 'Standard cold-phacoemulsification utilizing 2.2mm micro-incision. Stitchless and rapid healing.',
      price: 0
    },
    {
      id: 'phaco-premium-ozil',
      name: 'Alcon Centurion Phacoemulsification',
      desc: 'Active fluidics control keeping intraocular pressure highly stable, perfect for mature or hard cataracts.',
      price: 7500
    },
    {
      id: 'robotic-femtosecond',
      name: 'Robotic Femtosecond Laser (FLACS)',
      desc: 'Computer-guided laser performs perfect automated corneal incisions, capsulorhexis, and pre-fragmentation of lens. Maximum precision.',
      price: 26000
    }
  ];

  // LASIK Tech Levels
  const LASIK_TECH = [
    {
      id: 'prk-lasek',
      name: 'PRK (Surface Laser Ablation)',
      desc: 'No corneal flap created. Ideal for patients with active sports lifestyles or thin corneas.',
      price: 0
    },
    {
      id: 'femto-lasik',
      name: 'Bladeless Femto-LASIK',
      desc: 'Femtosecond laser creates an ultra-thin, highly uniform flap, followed by excimer laser correction. Rapid healing, comfortable.',
      price: 25000
    },
    {
      id: 'contoura-vision',
      name: 'Contoura Vision (Topography-Guided)',
      desc: 'Advanced personalized laser tracking and mapping 22,000 elevation points on the cornea. Corrects visual irregularities beyond standard specs, often yielding better than 20/20 vision.',
      price: 45000
    }
  ];

  // Retina Procedures
  const RETINA_PROC = [
    {
      id: 'vitrectomy-20g',
      name: 'Standard Vitrectomy Surgery (20G)',
      desc: 'General vitrectomy to clear vitreous hemorrhages or debris.',
      price: 0
    },
    {
      id: 'vitrectomy-23g',
      name: 'Sutureless Micro-Gauge Vitrectomy (23G/25G)',
      desc: 'High-speed cutting with microscopic sutureless self-sealing incisions for rapid recovery and minimal inflammation.',
      price: 18500
    },
    {
      id: 'anti-vegf-injection',
      name: 'Premium Anti-VEGF Biological Injection',
      desc: 'Intravitreal therapeutic injection to arrest macular edema and abnormal bleeding (e.g. wet AMD or severe diabetic retinopathy).',
      price: 28000
    }
  ];

  // Glaucoma Procedures
  const GLAUCOMA_PROC = [
    {
      id: 'laser-iridotomy',
      name: 'YAG Laser Iridotomy (Outpatient)',
      desc: 'Preventative laser treatment to create a small drainage hole in the iris, avoiding acute glaucoma attacks.',
      price: 0
    },
    {
      id: 'trabeculectomy',
      name: 'Standard Trabeculectomy Filtration Surgery',
      desc: 'Creating an internal micro-bypass pathway for fluid drainage to reduce pressure inside the eye.',
      price: 12000
    },
    {
      id: 'agv-shunt-implant',
      name: 'Ahmed Glaucoma Valve Shunt Implant',
      desc: 'Surgically implanting a micro-valved tube shunt to drain fluid continuously under high pressure conditions.',
      price: 36000
    }
  ];

  // Cornea Procedures
  const CORNEA_PROC = [
    {
      id: 'c3r-keratoconus',
      name: 'Corneal Collagen Cross-Linking (C3R)',
      desc: 'Riboflavin drops activated by ultraviolet-A light to harden and stabilize progressive keratoconus.',
      price: 0
    },
    {
      id: 'dalk-lamellar',
      name: 'DALK (Deep Anterior Lamellar Keratoplasty)',
      desc: 'Partial thickness corneal transplant preserving the patient’s healthy internal endothelial layer to reduce graft rejection risk.',
      price: 35000
    },
    {
      id: 'penetrating-keratoplasty',
      name: 'Penetrating Keratoplasty (Full Corneal Graft)',
      desc: 'Full-thickness corneal transplant utilizing high-quality imported donor cornea tissues from certified eye banks.',
      price: 49000
    }
  ];

  // Accomodation / Room Rent
  const ROOM_TYPES = [
    { id: 'general', name: 'General Ward', desc: 'Shared clinical ward layout (cost optimized)', price: 1500 },
    { id: 'semi-private', name: 'Semi-Private Room', desc: 'Twin shared room with visual partition curtains', price: 3500 },
    { id: 'private', name: 'Private Single Room', desc: 'Exclusive single patient room with attached bathroom & AC', price: 6500 },
    { id: 'deluxe', name: 'Premium Deluxe Suite', desc: 'Spacious flatlet with lounge sofa, nurse alarm desk, television, and private pantry', price: 11000 }
  ];

  // Calculate detailed items
  const generateCostBreakdown = (): CostItem[] => {
    const items: CostItem[] = [];
    const baseSelected = TREATMENTS.find(t => t.id === selectedTreatment);
    if (!baseSelected) return items;

    // 1. Base surgical fee
    items.push({
      name: `${baseSelected.name} - Surgeon & Professional Fee`,
      amount: baseSelected.basePrice,
      category: 'Surgery'
    });

    // 2. Specific lens / material / tech modifiers
    if (selectedTreatment === 'cataract') {
      const selectedLens = LENS_OPTIONS.find(l => l.id === selectedLensType);
      if (selectedLens && selectedLens.price > 0) {
        items.push({
          name: `IOL Lens: ${selectedLens.name} (${selectedLens.brand})`,
          amount: selectedLens.price,
          category: 'Lens/Material'
        });
      } else if (selectedLens) {
        items.push({
          name: `IOL Lens: ${selectedLens.name} (Included)`,
          amount: 0,
          category: 'Lens/Material'
        });
      }

      const selectedCataractMethod = CATARACT_METHODS.find(m => m.id === selectedMethod);
      if (selectedCataractMethod && selectedCataractMethod.price > 0) {
        items.push({
          name: `Surgical Technology: ${selectedCataractMethod.name}`,
          amount: selectedCataractMethod.price,
          category: 'Hospital/OT'
        });
      }
    } else if (selectedTreatment === 'lasik') {
      const tech = LASIK_TECH.find(t => t.id === selectedLasikTech);
      if (tech && tech.price > 0) {
        items.push({
          name: `Laser Technology Upgrade: ${tech.name}`,
          amount: tech.price,
          category: 'Surgery'
        });
      }
    } else if (selectedTreatment === 'retina') {
      const ret = RETINA_PROC.find(r => r.id === selectedRetinaProc);
      if (ret && ret.price > 0) {
        items.push({
          name: `Procedure Protocol: ${ret.name}`,
          amount: ret.price,
          category: 'Surgery'
        });
      }
    } else if (selectedTreatment === 'glaucoma') {
      const gl = GLAUCOMA_PROC.find(g => g.id === selectedGlaucomaProc);
      if (gl && gl.price > 0) {
        items.push({
          name: `Procedure Protocol: ${gl.name}`,
          amount: gl.price,
          category: 'Surgery'
        });
      }
    } else if (selectedTreatment === 'cornea') {
      const co = CORNEA_PROC.find(c => c.id === selectedCorneaProc);
      if (co && co.price > 0) {
        items.push({
          name: `Procedure Protocol: ${co.name}`,
          amount: co.price,
          category: 'Surgery'
        });
      }
    }

    // 3. Operating Theatre & Consumables package
    let otCharges = 6500;
    if (selectedTreatment === 'cataract' && selectedMethod === 'robotic-femtosecond') {
      otCharges = 12500; // Robotic suites require higher system run calibrations
    }
    items.push({
      name: 'Advanced Modular OT & HEPA Sterilization Charges',
      amount: otCharges,
      category: 'Hospital/OT'
    });

    // 4. Room rent & Nursing care (estimated 1 day stay or daycare package)
    const room = ROOM_TYPES.find(r => r.id === roomCategory);
    if (room) {
      items.push({
        name: `Accommodation Bed Charges: ${room.name} (Daycare Package)`,
        amount: room.price,
        category: 'Hospital/OT'
      });
    }

    // 5. Pre-operative scans (Optional)
    if (includePreOpScans) {
      let scanCost = 2500;
      if (selectedTreatment === 'cataract') scanCost = 2800; // IOL Master 700 optical biometry + Corneal topography
      if (selectedTreatment === 'lasik') scanCost = 3500; // Pentacam corneal wavefront topography & pachymetry
      if (selectedTreatment === 'retina') scanCost = 3000; // OCT Macular scan + FFA angiography scan
      items.push({
        name: `Pre-operative Diagnostic Screening & Mapping Scans`,
        amount: scanCost,
        category: 'Diagnostics'
      });
    }

    // 6. Post-operative medical kit & safety eyeglasses (Optional)
    if (includePostOpKit) {
      items.push({
        name: 'Post-operative Protective Sunglasses, Antibiotic Drops & Care Kit',
        amount: 1200,
        category: 'Consumables'
      });
    }

    // Branch specific cost adjustments (Barrackpore HQ standard, Salt lake +5%, Siliguri -3%, Howrah flat)
    const branchObj = BRANCHES.find(b => b.id === selectedBranch);
    if (branchObj) {
      let adjustment = 0;
      if (branchObj.id === 'br-2') {
        adjustment = Math.round(items.reduce((acc, cur) => acc + cur.amount, 0) * 0.04);
        items.push({
          name: 'Metro Center Prime Infrastructure Surcharge (Salt Lake)',
          amount: adjustment,
          category: 'Hospital/OT'
        });
      } else if (branchObj.id === 'br-4') {
        adjustment = -Math.round(items.reduce((acc, cur) => acc + cur.amount, 0) * 0.03);
        items.push({
          name: 'Siliguri Regional Branch Cost Mitigation Benefit',
          amount: adjustment,
          category: 'Hospital/OT'
        });
      }
    }

    return items;
  };

  const costBreakdown = generateCostBreakdown();
  const totalCostBeforeInsurance = costBreakdown.reduce((sum, item) => sum + item.amount, 0);

  // Insurance calculation
  const approvedCoverage = hasInsurance ? Math.round(totalCostBeforeInsurance * ((100 - coPayPercentage) / 100)) : 0;
  const outOfPocketExpense = totalCostBeforeInsurance - approvedCoverage;

  // Handle book appointment callback inside page
  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingName || !bookingPhone) return;

    setIsBooked(true);
    addAuditLog('Patient', 'System', `Cost Calculator Quote Request issued for ${bookingName} (${bookingPhone}) for treatment: ${selectedTreatment}.`);
    
    // Trigger virtual email notifications
    addNotification('SMS', bookingPhone, 'Disha Quote Booked', `Dear ${bookingName}, your visual treatment estimate of ₹${outOfPocketExpense.toLocaleString('en-IN')} has been booked. A consultation is reserved on ${preferredDate || 'next business day'}. Track code: EST-${Math.floor(1000 + Math.random() * 9000)}.`);
    
    if (bookingEmail) {
      addNotification('Email', bookingEmail, 'Disha Clinical Quote Detailed PDF Breakdown', `Hello ${bookingName},\n\nWe have summarized your estimated medical package at Disha Eye Hospitals. Your total out-of-pocket expense is ₹${outOfPocketExpense.toLocaleString('en-IN')}.\n\nSelected Treatment: ${TREATMENTS.find(t => t.id === selectedTreatment)?.name}.\n\nOur team will coordinate your visual screening on arrival.`);
    }
  };

  // Helper for rendering rating stars
  const renderStars = (ratingStr: string) => {
    return <span className="text-yellow-500 font-bold ml-1">{ratingStr}</span>;
  };

  // PDF Quote print simulated handler
  const handlePrintQuote = () => {
    window.print();
    addAuditLog('System', 'System', `Printed detailed eye surgery cost quote for reference.`);
  };

  return (
    <div className="bg-slate-50 min-h-screen py-10" id="calculator-main-container">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Elegant Hero Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-100 text-blue-900 px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest">
            <Calculator className="w-3.5 h-3.5 text-emerald-600" />
            <span>Interactive Financial Transparency</span>
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight sm:text-5xl">
            Treatment &amp; Surgery <span className="text-blue-900">Cost Calculator</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            At Disha Eye Hospitals, we believe in honest, upfront care. Calculate itemized surgical expenses, select high-performance Intraocular Lenses (IOLs), evaluate insurance cashless approvals, and compare branch rates in real-time.
          </p>
        </div>

        {/* Step progress bar */}
        <div className="max-w-4xl mx-auto mb-10">
          <div className="flex items-center justify-between relative">
            <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-slate-200 -translate-y-1/2 z-0" />
            
            {[
              { step: 1, label: 'Select Treatment' },
              { step: 2, label: 'Customize Tech & Lenses' },
              { step: 3, label: 'Room & Insurance' },
              { step: 4, label: 'Detailed Breakdown' }
            ].map((itm) => (
              <button
                key={itm.step}
                onClick={() => {
                  if (itm.step <= activeStep || activeStep === 4) {
                    setActiveStep(itm.step);
                  }
                }}
                className="relative z-10 flex flex-col items-center group focus:outline-none"
              >
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all border ${
                  activeStep === itm.step 
                    ? 'bg-blue-900 text-white border-blue-900 ring-4 ring-blue-100' 
                    : activeStep > itm.step 
                      ? 'bg-emerald-600 text-white border-emerald-600' 
                      : 'bg-white text-slate-400 border-slate-200'
                }`}>
                  {activeStep > itm.step ? <CheckCircle2 className="w-5 h-5" /> : itm.step}
                </div>
                <span className={`text-[10px] mt-2 font-black uppercase tracking-wider transition-colors ${
                  activeStep === itm.step ? 'text-blue-900' : 'text-slate-400'
                }`}>
                  {itm.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Main interactive section - Bento style split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: STEP CONTROL PANELS (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Step 1: Select Treatment */}
            {activeStep === 1 && (
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-3xs space-y-6">
                <div>
                  <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-blue-100 text-blue-900 flex items-center justify-center text-sm font-bold">1</span>
                    Which Eye Treatment or Surgery do you need?
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">Select the therapeutic category to configure customized technical specifications.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {TREATMENTS.map((treatment) => (
                    <div 
                      key={treatment.id}
                      onClick={() => {
                        setSelectedTreatment(treatment.id);
                        // Reset sub-specifications
                        if (treatment.id !== 'cataract') {
                          setSelectedLensType('indian-monofocal');
                        } else {
                          setSelectedLensType('imported-monofocal');
                        }
                      }}
                      className={`border-2 rounded-2xl p-4 cursor-pointer transition-all flex items-start space-x-3.5 hover:border-blue-200 hover:bg-slate-50/50 ${
                        selectedTreatment === treatment.id 
                          ? 'border-blue-900 bg-blue-50/20 shadow-3xs' 
                          : 'border-slate-100 bg-white'
                      }`}
                    >
                      <div className="text-2xl mt-0.5 bg-slate-100 p-2 rounded-xl">{treatment.icon}</div>
                      <div className="space-y-1">
                        <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">{treatment.name}</h4>
                        <p className="text-2xs text-slate-500 leading-relaxed">{treatment.shortDesc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-blue-50/50 border border-blue-100/50 p-4 rounded-2xl flex items-start space-x-3 text-xs text-blue-950">
                  <Info className="w-4 h-4 text-blue-900 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <strong className="font-extrabold uppercase tracking-wider text-[10px] text-blue-900 block">Clinical Context:</strong>
                    <p className="text-2xs leading-relaxed text-slate-600">
                      {TREATMENTS.find(t => t.id === selectedTreatment)?.info} Pre-operative checks at our regional vision centers are recommended to certify biological eligibility before scheduling the final OT.
                    </p>
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    onClick={() => setActiveStep(2)}
                    className="bg-blue-950 hover:bg-blue-900 text-white font-extrabold text-xs uppercase tracking-wider px-6 py-3 rounded-xl inline-flex items-center transition-all group"
                  >
                    Configure Custom Lenses
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Customize Tech & Lenses */}
            {activeStep === 2 && (
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-3xs space-y-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                      <span className="w-7 h-7 rounded-lg bg-blue-100 text-blue-900 flex items-center justify-center text-sm font-bold">2</span>
                      Customize Technical Specifications
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">Configure lenses, machine laser levels, and procedural components for the chosen surgery.</p>
                  </div>
                  <span className="bg-blue-100 text-blue-900 text-[9px] font-black uppercase px-2.5 py-1 rounded-full tracking-wider">
                    {TREATMENTS.find(t => t.id === selectedTreatment)?.name}
                  </span>
                </div>

                {/* Sub configuration dependent on Treatment */}
                {selectedTreatment === 'cataract' && (
                  <div className="space-y-6">
                    
                    {/* Machine Method Selection */}
                    <div className="space-y-3">
                      <label className="text-xs font-black uppercase text-slate-400 tracking-wider">A. Choose Surgical Technology / Machine Method</label>
                      <div className="grid grid-cols-1 gap-3">
                        {CATARACT_METHODS.map((method) => (
                          <div 
                            key={method.id}
                            onClick={() => setSelectedMethod(method.id)}
                            className={`border rounded-xl p-3.5 cursor-pointer transition-all flex justify-between items-center ${
                              selectedMethod === method.id 
                                ? 'border-blue-950 bg-blue-50/10 shadow-3xs' 
                                : 'border-slate-100 hover:bg-slate-50/50 bg-white'
                            }`}
                          >
                            <div className="space-y-1 max-w-[80%]">
                              <h5 className="text-xs font-extrabold text-slate-900">{method.name}</h5>
                              <p className="text-3xs text-slate-500 leading-relaxed">{method.desc}</p>
                            </div>
                            <div className="text-right shrink-0">
                              <span className="text-xs font-black text-slate-800">
                                {method.price === 0 ? 'Base Machine Included' : `+ ₹ ${method.price.toLocaleString('en-IN')}`}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Intraocular Lens Selection */}
                    <div className="space-y-3">
                      <label className="text-xs font-black uppercase text-slate-400 tracking-wider">B. Choose Intraocular Lens (IOL) Model</label>
                      <div className="grid grid-cols-1 gap-3">
                        {LENS_OPTIONS.map((lens) => (
                          <div 
                            key={lens.id}
                            onClick={() => setSelectedLensType(lens.id)}
                            className={`border rounded-xl p-3.5 cursor-pointer transition-all flex flex-col md:flex-row justify-between md:items-center gap-3 ${
                              selectedLensType === lens.id 
                                ? 'border-blue-950 bg-blue-50/10 shadow-3xs' 
                                : 'border-slate-100 hover:bg-slate-50/50 bg-white'
                            }`}
                          >
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <h5 className="text-xs font-extrabold text-slate-900">{lens.name}</h5>
                                <span className="text-[9px] bg-slate-100 text-slate-600 font-semibold px-2 py-0.5 rounded-md">Brand: {lens.brand}</span>
                              </div>
                              <p className="text-3xs text-slate-500 leading-relaxed">{lens.desc}</p>
                            </div>
                            <div className="text-right shrink-0 flex items-center justify-between md:flex-col md:items-end">
                              <span className="text-xs font-black text-slate-800">
                                {lens.price === 0 ? 'Standard Foldable Included' : `+ ₹ ${lens.price.toLocaleString('en-IN')}`}
                              </span>
                              <div className="text-3xs text-amber-500 font-semibold">Hospital Rating: {renderStars(lens.rating)}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                )}

                {selectedTreatment === 'lasik' && (
                  <div className="space-y-4">
                    <label className="text-xs font-black uppercase text-slate-400 tracking-wider">Choose Lasik Laser Protocol</label>
                    <div className="grid grid-cols-1 gap-3">
                      {LASIK_TECH.map((tech) => (
                        <div 
                          key={tech.id}
                          onClick={() => setSelectedLasikTech(tech.id)}
                          className={`border rounded-xl p-3.5 cursor-pointer transition-all flex justify-between items-center ${
                            selectedLasikTech === tech.id 
                              ? 'border-blue-950 bg-blue-50/10 shadow-3xs' 
                              : 'border-slate-100 hover:bg-slate-50/50 bg-white'
                          }`}
                        >
                          <div className="space-y-1 max-w-[80%]">
                            <h5 className="text-xs font-extrabold text-slate-900">{tech.name}</h5>
                            <p className="text-3xs text-slate-500 leading-relaxed">{tech.desc}</p>
                          </div>
                          <div className="text-right shrink-0">
                            <span className="text-xs font-black text-slate-800">
                              {tech.price === 0 ? 'Standard PRK Included' : `+ ₹ ${tech.price.toLocaleString('en-IN')}`}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {selectedTreatment === 'retina' && (
                  <div className="space-y-4">
                    <label className="text-xs font-black uppercase text-slate-400 tracking-wider">Choose Retina Therapeutic Protocol</label>
                    <div className="grid grid-cols-1 gap-3">
                      {RETINA_PROC.map((ret) => (
                        <div 
                          key={ret.id}
                          onClick={() => setSelectedRetinaProc(ret.id)}
                          className={`border rounded-xl p-3.5 cursor-pointer transition-all flex justify-between items-center ${
                            selectedRetinaProc === ret.id 
                              ? 'border-blue-950 bg-blue-50/10 shadow-3xs' 
                              : 'border-slate-100 hover:bg-slate-50/50 bg-white'
                          }`}
                        >
                          <div className="space-y-1 max-w-[80%]">
                            <h5 className="text-xs font-extrabold text-slate-900">{ret.name}</h5>
                            <p className="text-3xs text-slate-500 leading-relaxed">{ret.desc}</p>
                          </div>
                          <div className="text-right shrink-0">
                            <span className="text-xs font-black text-slate-800">
                              {ret.price === 0 ? 'Basic Vitrectomy Included' : `+ ₹ ${ret.price.toLocaleString('en-IN')}`}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {selectedTreatment === 'glaucoma' && (
                  <div className="space-y-4">
                    <label className="text-xs font-black uppercase text-slate-400 tracking-wider">Choose Glaucoma Control Surgery</label>
                    <div className="grid grid-cols-1 gap-3">
                      {GLAUCOMA_PROC.map((gl) => (
                        <div 
                          key={gl.id}
                          onClick={() => setSelectedGlaucomaProc(gl.id)}
                          className={`border rounded-xl p-3.5 cursor-pointer transition-all flex justify-between items-center ${
                            selectedGlaucomaProc === gl.id 
                              ? 'border-blue-950 bg-blue-50/10 shadow-3xs' 
                              : 'border-slate-100 hover:bg-slate-50/50 bg-white'
                          }`}
                        >
                          <div className="space-y-1 max-w-[80%]">
                            <h5 className="text-xs font-extrabold text-slate-900">{gl.name}</h5>
                            <p className="text-3xs text-slate-500 leading-relaxed">{gl.desc}</p>
                          </div>
                          <div className="text-right shrink-0">
                            <span className="text-xs font-black text-slate-800">
                              {gl.price === 0 ? 'Outpatient YAG Included' : `+ ₹ ${gl.price.toLocaleString('en-IN')}`}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {selectedTreatment === 'cornea' && (
                  <div className="space-y-4">
                    <label className="text-xs font-black uppercase text-slate-400 tracking-wider">Choose Cornea Suture Protocol</label>
                    <div className="grid grid-cols-1 gap-3">
                      {CORNEA_PROC.map((co) => (
                        <div 
                          key={co.id}
                          onClick={() => setSelectedCorneaProc(co.id)}
                          className={`border rounded-xl p-3.5 cursor-pointer transition-all flex justify-between items-center ${
                            selectedCorneaProc === co.id 
                              ? 'border-blue-950 bg-blue-50/10 shadow-3xs' 
                              : 'border-slate-100 hover:bg-slate-50/50 bg-white'
                          }`}
                        >
                          <div className="space-y-1 max-w-[80%]">
                            <h5 className="text-xs font-extrabold text-slate-900">{co.name}</h5>
                            <p className="text-3xs text-slate-500 leading-relaxed">{co.desc}</p>
                          </div>
                          <div className="text-right shrink-0">
                            <span className="text-xs font-black text-slate-800">
                              {co.price === 0 ? 'C3R UV Protocol Included' : `+ ₹ ${co.price.toLocaleString('en-IN')}`}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex justify-between pt-4 border-t border-slate-100">
                  <button
                    onClick={() => setActiveStep(1)}
                    className="border border-slate-200 text-slate-600 font-extrabold text-xs uppercase tracking-wider px-5 py-3 rounded-xl hover:bg-slate-50 transition-all"
                  >
                    Back to step 1
                  </button>
                  <button
                    onClick={() => setActiveStep(3)}
                    className="bg-blue-950 hover:bg-blue-900 text-white font-extrabold text-xs uppercase tracking-wider px-6 py-3 rounded-xl inline-flex items-center transition-all group"
                  >
                    Select Room &amp; Insurance
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Room Rent & Cashless Insurance TPA */}
            {activeStep === 3 && (
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-3xs space-y-6">
                <div>
                  <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-blue-100 text-blue-900 flex items-center justify-center text-sm font-bold">3</span>
                    Room Preference &amp; Cashless Coverage
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">Configure hospital daycare packages and evaluate your corporate/personal medical card benefits.</p>
                </div>

                {/* Branch Selection */}
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase text-slate-400 tracking-wider flex items-center">
                    <MapPin className="w-3.5 h-3.5 mr-1 text-emerald-600 animate-bounce" /> Preferred Treatment Branch
                  </label>
                  <select 
                    value={selectedBranch}
                    onChange={(e) => setSelectedBranch(e.target.value)}
                    className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-900 text-slate-800"
                  >
                    {BRANCHES.map(b => (
                      <option key={b.id} value={b.id}>{b.name} ({b.city})</option>
                    ))}
                  </select>
                </div>

                {/* Accomodation selector */}
                <div className="space-y-3">
                  <label className="text-xs font-black uppercase text-slate-400 tracking-wider">Choose Hospital Room Category (Inc. Nursing &amp; OT Consumables)</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {ROOM_TYPES.map((room) => (
                      <div 
                        key={room.id}
                        onClick={() => setRoomCategory(room.id)}
                        className={`border rounded-xl p-4 cursor-pointer transition-all flex flex-col justify-between ${
                          roomCategory === room.id 
                            ? 'border-blue-950 bg-blue-50/10 shadow-3xs' 
                            : 'border-slate-100 hover:bg-slate-50/50 bg-white'
                        }`}
                      >
                        <div>
                          <h5 className="text-xs font-extrabold text-slate-900">{room.name}</h5>
                          <p className="text-3xs text-slate-500 mt-0.5 leading-relaxed">{room.desc}</p>
                        </div>
                        <span className="text-xs font-black text-blue-900 mt-2 block">
                          ₹ {room.price.toLocaleString('en-IN')} <span className="text-3xs font-medium text-slate-400">/ Daycare</span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Insurance / TPA segment */}
                <div className="border border-slate-100 p-5 rounded-2xl bg-slate-50/40 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center">
                        <ShieldCheck className="w-4 h-4 mr-1 text-emerald-600" /> Cashless Insurance / TPA Coverage
                      </h4>
                      <p className="text-3xs text-slate-500">Check if your policy covers cataract or refractive surgeries with zero out-of-pocket stress.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={hasInsurance} 
                        onChange={(e) => setHasInsurance(e.target.checked)} 
                        className="sr-only peer" 
                      />
                      <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-600"></div>
                    </label>
                  </div>

                  {hasInsurance && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-slate-100 animate-slideUp">
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Select Insurance Partner</label>
                        <select 
                          value={insuranceProvider}
                          onChange={(e) => setInsuranceProvider(e.target.value)}
                          className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none"
                        >
                          {INSURANCE_PARTNERS.map(i => (
                            <option key={i.name} value={i.name}>{i.name}</option>
                          ))}
                          <option value="CGHS">Central Government Health Scheme (CGHS)</option>
                          <option value="WBHS">West Bengal Health Scheme (WBHS)</option>
                          <option value="Ayushman Bharat">Ayushman Bharat (PM-JAY)</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <div className="flex justify-between items-center">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Estimated Co-Payment</label>
                          <span className="text-2xs font-extrabold text-blue-900">{coPayPercentage}% Co-Pay</span>
                        </div>
                        <input 
                          type="range" 
                          min="0" 
                          max="50" 
                          step="5"
                          value={coPayPercentage} 
                          onChange={(e) => setCoPayPercentage(Number(e.target.value))} 
                          className="w-full accent-blue-900" 
                        />
                        <span className="text-[9px] text-slate-400 block">Typical co-pay is 10% for non-medical components.</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Additional parameters */}
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase text-slate-400 tracking-wider">Include Optional Care Components</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="flex items-start p-3 bg-slate-50 hover:bg-slate-100/50 rounded-xl cursor-pointer select-none">
                      <input 
                        type="checkbox" 
                        checked={includePreOpScans} 
                        onChange={(e) => setIncludePreOpScans(e.target.checked)}
                        className="rounded border-slate-300 text-blue-900 focus:ring-blue-900 mt-1 mr-3"
                      />
                      <div>
                        <span className="text-xs font-bold text-slate-900">Pre-Op Diagnostics</span>
                        <p className="text-3xs text-slate-500">Biometry, Macular OCT and corneal wave topography mapping scans before surgery.</p>
                      </div>
                    </label>

                    <label className="flex items-start p-3 bg-slate-50 hover:bg-slate-100/50 rounded-xl cursor-pointer select-none">
                      <input 
                        type="checkbox" 
                        checked={includePostOpKit} 
                        onChange={(e) => setIncludePostOpKit(e.target.checked)}
                        className="rounded border-slate-300 text-blue-900 focus:ring-blue-900 mt-1 mr-3"
                      />
                      <div>
                        <span className="text-xs font-bold text-slate-900">Post-Op Kit &amp; Specs</span>
                        <p className="text-3xs text-slate-500">Includes medical eye drops, sterile wipes, and dark protective glasses.</p>
                      </div>
                    </label>
                  </div>
                </div>

                <div className="flex justify-between pt-4 border-t border-slate-100">
                  <button
                    onClick={() => setActiveStep(2)}
                    className="border border-slate-200 text-slate-600 font-extrabold text-xs uppercase tracking-wider px-5 py-3 rounded-xl hover:bg-slate-50 transition-all"
                  >
                    Back to step 2
                  </button>
                  <button
                    onClick={() => setActiveStep(4)}
                    className="bg-blue-950 hover:bg-blue-900 text-white font-extrabold text-xs uppercase tracking-wider px-6 py-3 rounded-xl inline-flex items-center transition-all group"
                  >
                    View Detailed Breakdown
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: Detailed Breakdown */}
            {activeStep === 4 && (
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-3xs space-y-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-lg font-black text-slate-900">Estimated Medical Quote</h3>
                    <p className="text-xs text-slate-400 mt-0.5">Below is your complete cost itemization at {BRANCHES.find(b => b.id === selectedBranch)?.name}.</p>
                  </div>
                  <button 
                    onClick={handlePrintQuote}
                    className="border border-slate-200 hover:bg-slate-50 text-slate-600 font-extrabold text-[10px] uppercase tracking-wider px-3.5 py-2 rounded-xl inline-flex items-center transition-colors"
                  >
                    <Printer className="w-3.5 h-3.5 mr-1.5" /> Print Quote
                  </button>
                </div>

                {/* Cost Items Grid */}
                <div className="border border-slate-100 rounded-2xl overflow-hidden">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="bg-slate-50 text-slate-400 font-black uppercase tracking-wider border-b border-slate-100">
                        <th className="px-4 py-3">Expense Component</th>
                        <th className="px-4 py-3">Category</th>
                        <th className="px-4 py-3 text-right">Amount (INR)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                      {costBreakdown.map((item, i) => (
                        <tr key={i} className="hover:bg-slate-50/30 transition-colors">
                          <td className="px-4 py-3.5 font-bold text-slate-900 text-2xs md:text-xs">{item.name}</td>
                          <td className="px-4 py-3.5">
                            <span className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md ${
                              item.category === 'Surgery' ? 'bg-indigo-50 text-indigo-700' :
                              item.category === 'Lens/Material' ? 'bg-amber-50 text-amber-700' :
                              item.category === 'Hospital/OT' ? 'bg-blue-50 text-blue-700' :
                              item.category === 'Diagnostics' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'
                            }`}>
                              {item.category}
                            </span>
                          </td>
                          <td className="px-4 py-3.5 text-right font-black text-slate-950">
                            {item.amount === 0 ? 'Free (Included)' : `₹ ${item.amount.toLocaleString('en-IN')}`}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Sub comparisons across branches */}
                <div className="bg-slate-50/50 p-5 rounded-2xl border border-slate-100 space-y-3">
                  <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center">
                    <TrendingUp className="w-3.5 h-3.5 mr-1.5 text-blue-900" /> Compare Rates Across Disha Branches
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                    {BRANCHES.map((b) => {
                      let modifier = 1.0;
                      if (b.id === 'br-2') modifier = 1.04; // Salt Lake
                      if (b.id === 'br-4') modifier = 0.97; // Siliguri
                      const branchEstimated = Math.round(totalCostBeforeInsurance * modifier);
                      return (
                        <div key={b.id} className={`p-3 rounded-xl border ${b.id === selectedBranch ? 'bg-white border-blue-900 shadow-3xs' : 'bg-slate-50 border-slate-100'}`}>
                          <span className="text-3xs font-extrabold text-slate-400 uppercase block truncate">{b.name.split(' ').slice(1).join(' ')}</span>
                          <span className="text-xs font-black text-slate-900 block mt-1">₹ {branchEstimated.toLocaleString('en-IN')}</span>
                          {b.id === selectedBranch && <span className="text-[8px] text-blue-900 font-extrabold uppercase mt-0.5 block tracking-wider">Active</span>}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="flex justify-between pt-2">
                  <button
                    onClick={() => setActiveStep(3)}
                    className="border border-slate-200 text-slate-600 font-extrabold text-xs uppercase tracking-wider px-5 py-3 rounded-xl hover:bg-slate-50 transition-all"
                  >
                    Back to step 3
                  </button>
                  <button
                    onClick={() => setActiveStep(1)}
                    className="bg-blue-950 hover:bg-blue-900 text-white font-extrabold text-xs uppercase tracking-wider px-6 py-3 rounded-xl transition-all"
                  >
                    New Calculation
                  </button>
                </div>
              </div>
            )}

            {/* Quick Consultation Booking Section */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-3xs space-y-5">
              <div className="flex items-start space-x-3">
                <div className="p-2.5 bg-emerald-50 text-emerald-800 rounded-2xl">
                  <BookmarkCheck className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider">Book Consultation &amp; Eligibility Scan</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Secure your appointment slot for full optical diagnostic verification with our leading eye specialists.</p>
                </div>
              </div>

              {isBooked ? (
                <div className="bg-emerald-50 border border-emerald-100 p-5 rounded-2xl text-center space-y-3 animate-fadeIn">
                  <div className="inline-flex items-center justify-center w-10 h-10 bg-emerald-600 text-white rounded-full font-black text-lg">✓</div>
                  <div>
                    <h5 className="text-xs font-black text-emerald-950 uppercase tracking-wider">Booking Slot Reserved Successfully!</h5>
                    <p className="text-3xs text-emerald-900 mt-1 leading-relaxed">
                      Your estimate calculation is locked. A confirmation text message containing detailed directions has been sent to your mobile phone number.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-4 pt-1">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-3xs font-black text-slate-400 uppercase tracking-wider">Full Patient Name *</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="Somnath Chatterjee"
                        value={bookingName}
                        onChange={(e) => setBookingName(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-blue-900"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-3xs font-black text-slate-400 uppercase tracking-wider">Phone Mobile Number *</label>
                      <input 
                        type="tel" 
                        required 
                        placeholder="+91 98301 98301"
                        value={bookingPhone}
                        onChange={(e) => setBookingPhone(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-blue-900"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-3xs font-black text-slate-400 uppercase tracking-wider">Email (For Detail Invoice Breakdown)</label>
                      <input 
                        type="email" 
                        placeholder="patient@disha.com"
                        value={bookingEmail}
                        onChange={(e) => setBookingEmail(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-blue-900"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-3xs font-black text-slate-400 uppercase tracking-wider">Preferred Consult Date</label>
                      <input 
                        type="date" 
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-blue-900"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-[10px] uppercase tracking-wider px-6 py-3 rounded-xl inline-flex items-center transition-colors shadow-xs"
                    >
                      <Stethoscope className="w-4 h-4 mr-1.5" /> Book Doctor Consult &amp; Locked Estimate
                    </button>
                  </div>
                </form>
              )}
            </div>

          </div>

          {/* RIGHT: LIVE ESTIMATE CARD (5 Cols) */}
          <div className="lg:col-span-5 sticky top-28 space-y-6">
            
            {/* Main Premium Quote Summary Box */}
            <div className="bg-gradient-to-br from-slate-900 to-blue-950 text-white rounded-3xl p-6 shadow-md relative overflow-hidden space-y-6">
              
              {/* background visual patterns */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-800/10 rounded-full blur-2xl" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-xl" />

              <div className="flex justify-between items-center relative z-10">
                <span className="text-[10px] font-black uppercase bg-white/10 px-3 py-1 rounded-full tracking-widest text-emerald-400 flex items-center">
                  <Sparkles className="w-3.5 h-3.5 mr-1" /> Real-time Calculation
                </span>
                <span className="text-3xs text-slate-400 font-bold uppercase tracking-wider">Est. Code: DS-2026</span>
              </div>

              {/* Pricing breakdown summary */}
              <div className="space-y-4 pt-2 relative z-10">
                
                {/* Visual treatment label */}
                <div className="space-y-0.5">
                  <span className="text-4xs text-slate-400 uppercase tracking-widest font-black block">Selected Clinical Treatment</span>
                  <span className="text-sm font-extrabold text-white tracking-wide uppercase">
                    {TREATMENTS.find(t => t.id === selectedTreatment)?.name}
                  </span>
                </div>

                {/* dynamic specs labels depending on treatment */}
                <div className="grid grid-cols-2 gap-4 border-t border-b border-white/10 py-3 text-3xs text-slate-300 font-extrabold uppercase tracking-wider">
                  <div>
                    <span className="text-4xs text-slate-500 block">Tech/Method:</span>
                    <span className="text-white">
                      {selectedTreatment === 'cataract' ? CATARACT_METHODS.find(m => m.id === selectedMethod)?.name :
                       selectedTreatment === 'lasik' ? LASIK_TECH.find(t => t.id === selectedLasikTech)?.name :
                       selectedTreatment === 'retina' ? RETINA_PROC.find(r => r.id === selectedRetinaProc)?.name :
                       selectedTreatment === 'glaucoma' ? GLAUCOMA_PROC.find(g => g.id === selectedGlaucomaProc)?.name :
                       CORNEA_PROC.find(c => c.id === selectedCorneaProc)?.name}
                    </span>
                  </div>
                  <div>
                    <span className="text-4xs text-slate-500 block">Lens Customization:</span>
                    <span className="text-white">
                      {selectedTreatment === 'cataract' ? LENS_OPTIONS.find(l => l.id === selectedLensType)?.name : 'Not Applicable'}
                    </span>
                  </div>
                  <div>
                    <span className="text-4xs text-slate-500 block">Location Branch:</span>
                    <span className="text-white">{BRANCHES.find(b => b.id === selectedBranch)?.name.replace('Disha ', '')}</span>
                  </div>
                  <div>
                    <span className="text-4xs text-slate-500 block">Bed Category:</span>
                    <span className="text-white">{ROOM_TYPES.find(r => r.id === roomCategory)?.name}</span>
                  </div>
                </div>

                {/* Main numbers display */}
                <div className="space-y-3 pt-1">
                  
                  {/* Total package */}
                  <div className="flex justify-between items-center">
                    <span className="text-3xs uppercase font-extrabold text-slate-400 tracking-wider">Total Package Cost:</span>
                    <span className="text-xs font-bold text-slate-200">₹ {totalCostBeforeInsurance.toLocaleString('en-IN')}</span>
                  </div>

                  {/* Cashless benefits */}
                  {hasInsurance && (
                    <>
                      <div className="flex justify-between items-center text-emerald-400 font-extrabold">
                        <span className="text-3xs uppercase tracking-wider">TPA Approved Coverage ({100 - coPayPercentage}%):</span>
                        <span>- ₹ {approvedCoverage.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="text-[10px] text-emerald-400/80 bg-emerald-950/40 border border-emerald-900/40 p-2.5 rounded-xl flex items-center">
                        <ShieldAlert className="w-3.5 h-3.5 mr-1.5 shrink-0" />
                        <span>Coverage approved via <strong>{insuranceProvider}</strong>. Co-payment applies.</span>
                      </div>
                    </>
                  )}

                  {/* Final pay estimate */}
                  <div className="bg-white/5 p-4 rounded-2xl flex justify-between items-center border border-white/5">
                    <div className="space-y-0.5">
                      <span className="text-[10px] font-black uppercase text-emerald-400 tracking-wider block">Estimated Cash Out-of-Pocket:</span>
                      <span className="text-4xs text-slate-400 block leading-tight">Subject to biological verification</span>
                    </div>
                    <span className="text-3xl font-black text-white tracking-tighter">
                      ₹ {outOfPocketExpense.toLocaleString('en-IN')}
                    </span>
                  </div>

                </div>

              </div>

              {/* Footnotes */}
              <div className="space-y-2 border-t border-white/5 pt-4 text-4xs text-slate-400 leading-normal">
                <p>⚠️ Rates estimated here represent reasonable diagnostic &amp; daycare medical surgical bundles in West Bengal regional clinics.</p>
                <p>✔️ Estimates are inclusive of standard consumables, nursing, OT sterilization, surgeon fee, and post-operative protection kits.</p>
              </div>

            </div>

            {/* Cost-Related FAQ accordions */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-3xs space-y-4">
              <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center">
                <HelpCircle className="w-4 h-4 mr-1.5 text-blue-900" /> Frequently Asked Cost Questions
              </h4>
              
              <div className="space-y-3 divide-y divide-slate-100 text-xs font-medium text-slate-700">
                <div className="space-y-1 pt-1.5">
                  <h5 className="font-extrabold text-slate-950">Is Cataract surgery covered by Government Schemes?</h5>
                  <p className="text-2xs text-slate-500 leading-relaxed">
                    Yes. Disha Eye Hospitals supports major government initiatives including Swasthya Sathi, CGHS, and corporate cashless TPAs. Please declare cards at our check-in desk during admission.
                  </p>
                </div>
                
                <div className="space-y-1 pt-3">
                  <h5 className="font-extrabold text-slate-950">What is the core difference in lens costs?</h5>
                  <p className="text-2xs text-slate-500 leading-relaxed">
                    Monofocal lenses cover sharp distance vision but require reading spectacles. Multifocal and premium Trifocal/EDoF lenses correct both near, middle and far ranges, minimizing spectacles dependency completely.
                  </p>
                </div>

                <div className="space-y-1 pt-3">
                  <h5 className="font-extrabold text-slate-950">Why does LASIK cost fluctuate between options?</h5>
                  <p className="text-2xs text-slate-500 leading-relaxed">
                    PRK is a surface treatment. Femto-LASIK uses a bladeless flap laser. Premium Contoura Vision mapped 22,000 corneal points individually, correcting minor vision aberrations beyond spectacles.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
