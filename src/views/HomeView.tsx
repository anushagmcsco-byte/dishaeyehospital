/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { useHospital } from '../context/HospitalContext';
import { SERVICES, TESTIMONIALS, HEALTH_TIPS, INSURANCE_PARTNERS } from '../data';
import { 
  Eye, 
  Phone, 
  MapPin, 
  ShieldCheck, 
  ArrowRight, 
  Calendar, 
  ChevronRight, 
  MessageSquare, 
  AlertTriangle, 
  Heart, 
  Award,
  Zap,
  Activity,
  Droplet,
  Check,
  Calculator,
  Coins,
  Camera,
  UserCheck,
  Cpu
} from 'lucide-react';

interface HomeViewProps {
  setCurrentTab: (tab: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ setCurrentTab }) => {
  const { doctors, branches, bookAppointment } = useHospital();

  const [doctorPhoto, setDoctorPhoto] = useState<string>(() => {
    return localStorage.getItem('disha_doctor_vg_photo') || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&h=800&q=80';
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handlePhotoSync = () => {
      const savedPhoto = localStorage.getItem('disha_doctor_vg_photo');
      if (savedPhoto) {
        setDoctorPhoto(savedPhoto);
      }
    };

    window.addEventListener('disha_vg_photo_updated', handlePhotoSync);
    return () => {
      window.removeEventListener('disha_vg_photo_updated', handlePhotoSync);
    };
  }, []);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        localStorage.setItem('disha_doctor_vg_photo', base64String);
        setDoctorPhoto(base64String);
        window.dispatchEvent(new Event('disha_vg_photo_updated'));
      };
      reader.readAsDataURL(file);
    }
  };
  
  // Quick Appointment Form state
  const [patientName, setPatientName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState(doctors[0]?.id || '');
  const [selectedBranch, setSelectedBranch] = useState(branches[0]?.id || '');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('10:00 - 10:30 AM');
  const [symptoms, setSymptoms] = useState('');
  const [consultType, setConsultType] = useState<'In-Person' | 'Video' | 'Audio' | 'Chat'>('In-Person');
  const [isSuccess, setIsSuccess] = useState(false);

  // Inquiry Form state
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryMsg, setInquiryMsg] = useState('');
  const [inquirySent, setInquirySent] = useState(false);

  const activeDoctorObj = doctors.find(d => d.id === selectedDoctor);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName || !mobileNumber || !email || !date) {
      alert('Please fill out all required fields.');
      return;
    }

    const docObj = doctors.find(d => d.id === selectedDoctor);
    const brObj = branches.find(b => b.id === selectedBranch);

    bookAppointment({
      patientName,
      mobileNumber,
      email,
      doctorId: selectedDoctor,
      doctorName: docObj ? docObj.name : 'Eye Specialist',
      department: docObj ? docObj.specialization : 'General Ophthalmology',
      branchId: selectedBranch,
      branchName: brObj ? brObj.name : 'Main Branch',
      date,
      timeSlot,
      symptoms: symptoms || 'Routine Vision Checkup',
      consultationType: consultType
    });

    setIsSuccess(true);
    // Reset fields
    setPatientName('');
    setMobileNumber('');
    setEmail('');
    setSymptoms('');
    setDate('');
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryName || !inquiryEmail || !inquiryMsg) return;
    setInquirySent(true);
    setTimeout(() => {
      setInquirySent(false);
      setInquiryName('');
      setInquiryEmail('');
      setInquiryMsg('');
    }, 3000);
  };

  return (
    <div className="space-y-16 animate-fadeIn pb-16">
      
      {/* 1. HERO BANNER SECTION */}
      <section className="relative bg-slate-900 text-white overflow-hidden py-24 px-4 sm:px-6 lg:px-8">
        {/* Background Image / Pattern Decoration */}
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1579684389782-64d84b5e901a?auto=format&fit=crop&q=80&w=1200')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900 to-transparent"></div>
        
        <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
              <Award className="w-3.5 h-3.5 mr-1" />
              West Bengal&apos;s Most Trusted Eye Hospital Chain
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-white">
              Restoring <span className="text-emerald-400">Crystal Clear</span> Vision For 25+ Years.
            </h1>
            <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
              Experience world-class eye diagnostics and advanced micro-incision surgical treatments. Over 1 million successful vision recoveries. From pediatric vision screening to premium contoura LASIK.
            </p>
            
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <button 
                onClick={() => {
                  const element = document.getElementById('appointment-booking-section');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="flex items-center justify-center px-6 py-3.5 bg-emerald-500 text-slate-950 font-bold rounded-lg text-sm transition-all hover:bg-emerald-400 shadow-lg shadow-emerald-500/20 cursor-pointer"
                id="hero-cta-book"
              >
                <Calendar className="w-4 h-4 mr-2" />
                Book Appointment
              </button>
              
              <button 
                onClick={() => {
                  const element = document.getElementById('branches-locations');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="flex items-center justify-center px-6 py-3.5 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-lg text-sm border border-slate-700 transition-all cursor-pointer"
                id="hero-cta-branches"
              >
                Find Nearest Branch
                <ArrowRight className="w-4 h-4 ml-2 text-emerald-400" />
              </button>
            </div>

            {/* Quick emergency status banner */}
            <div className="pt-4 flex items-center space-x-4 text-xs text-slate-400">
              <div className="flex items-center text-red-400 font-semibold uppercase tracking-wider bg-red-500/10 px-2.5 py-1 rounded border border-red-500/20">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping mr-2"></span>
                Emergency Ocular Trauma Desk Active 24/7
              </div>
            </div>
          </div>

          {/* Feature Badge Grid on Hero Right */}
          <div className="lg:col-span-5 hidden lg:grid grid-cols-2 gap-4">
            <div className="bg-slate-850 p-6 rounded-xl border border-slate-850 hover:border-emerald-500/20 transition-all duration-300">
              <h3 className="text-emerald-400 text-3xl font-black">99.8%</h3>
              <p className="text-sm font-semibold text-white mt-1">Surgery Success Rate</p>
              <p className="text-xs text-slate-400 mt-1">High precision robotic micro-incisions.</p>
            </div>
            <div className="bg-slate-850 p-6 rounded-xl border border-slate-850 hover:border-emerald-500/20 transition-all duration-300">
              <h3 className="text-emerald-400 text-3xl font-black">30+</h3>
              <p className="text-sm font-semibold text-white mt-1">Senior Ophthalmologists</p>
              <p className="text-xs text-slate-400 mt-1">Educated at AIIMS, Sankara Nethralaya &amp; UK.</p>
            </div>
            <div className="bg-slate-850 p-6 rounded-xl border border-slate-850 hover:border-emerald-500/20 transition-all duration-300">
              <h3 className="text-emerald-400 text-3xl font-black">4</h3>
              <p className="text-sm font-semibold text-white mt-1">Ultra-Modern Facilities</p>
              <p className="text-xs text-slate-400 mt-1">High-end diagnostics &amp; surgical suites.</p>
            </div>
            <div className="bg-slate-850 p-6 rounded-xl border border-slate-850 hover:border-emerald-500/20 transition-all duration-300">
              <h3 className="text-emerald-400 text-3xl font-black">2.5 Lakhs+</h3>
              <p className="text-sm font-semibold text-white mt-1">Cataracts Restored</p>
              <p className="text-xs text-slate-400 mt-1">Advanced stitchless OPD lens implants.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EMERGENCY CALL BAR & STATS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-10">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          
          <div className="space-y-1 text-center md:text-left">
            <span className="text-xs font-bold uppercase text-emerald-600 tracking-wider">Accident &amp; Trauma Relief</span>
            <h2 className="text-xl font-bold text-slate-900 flex items-center justify-center md:justify-start">
              <AlertTriangle className="w-5 h-5 text-red-500 mr-2 shrink-0 animate-bounce" />
              Ocular Emergency?
            </h2>
            <p className="text-sm text-slate-500">Chemical burns, corneal tears, physical trauma, or sudden vision loss.</p>
          </div>

          <div className="flex flex-col sm:flex-row justify-center items-center space-y-3 sm:space-y-0 sm:space-x-4 md:col-span-2 md:justify-end">
            <a 
              href="tel:+919380001455" 
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-4 bg-red-650 hover:bg-red-700 text-white font-bold rounded-xl text-base transition-all shadow-md shadow-red-600/10 cursor-pointer"
              id="emergency-call-btn"
            >
              <Phone className="w-5 h-5 mr-2 animate-pulse" />
              Call Emergency Unit: +91 93800 01455
            </a>
            <button 
              onClick={() => setCurrentTab('contact')} 
              className="w-full sm:w-auto px-6 py-4 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold rounded-xl text-sm transition-all"
              id="emergency-contact-btn"
            >
              Directions to Hubballi HQ
            </button>
          </div>

        </div>
      </div>

      {/* 3. ABOUT HOSPITAL BRIEF SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-bold uppercase text-emerald-600 tracking-wider">Medical Director Welcome</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Dr. Virupaksha G (Dr. VG)
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm md:text-base font-medium">
              Dr. Virupaksha G (Dr. VG), a well-known <strong className="text-emerald-700">EYE SURGEON-SPECIALIST in Hubballi</strong>, has established Disha Super Speciality Eye Hospital and pledge to serve the society. Medical Director Dr. Virupaksha G, graduated from the premier institute - <strong className="text-blue-950 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-150">AIIMS (All India Institute of Medical Sciences, New Delhi)</strong>.
            </p>
            <p className="text-slate-600 leading-relaxed text-sm">
              Disha Super Speciality Eye Hospital is one of the foremost in the speciality in the region. A very well equipped hospital with all the latest facilities for comprehensive <strong className="text-emerald-600 font-bold">EYE CARE</strong>. It is located in the heart of the city near Old Court Circle in Deshpande Nagar Opposite to IDFC Bank (walkable distance from Kittur Rani Chennamma Circle).
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="flex items-start space-x-2">
                <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-sm font-semibold text-slate-800">AIIMS Alumni Director</span>
              </div>
              <div className="flex items-start space-x-2">
                <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-sm font-semibold text-slate-800">State-of-the-Art Diagnostics</span>
              </div>
              <div className="flex items-start space-x-2">
                <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-sm font-semibold text-slate-800">Super Speciality OT</span>
              </div>
              <div className="flex items-start space-x-2">
                <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-sm font-semibold text-slate-800">Heart of Hubballi Location</span>
              </div>
            </div>
            
            <div className="pt-2">
              <button 
                onClick={() => setCurrentTab('about')} 
                className="inline-flex items-center text-sm font-bold text-blue-900 hover:text-emerald-600 transition-colors"
                id="home-about-link"
              >
                Read More About Our Specialist Team
                <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          </div>

           {/* Visual illustration box with the Doctor's Portrait */}
          <div className="lg:col-span-5 relative group">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-emerald-500 to-blue-900 opacity-20 blur-lg"></div>
            <div className="relative bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-lg p-5 space-y-4">
              <div className="relative aspect-[3/4] max-w-sm mx-auto overflow-hidden rounded-xl border-4 border-slate-900/10 group/img">
                <img 
                  src={doctorPhoto} 
                  alt="Dr. Virupaksha G, Medical Director" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Camera Overlay Uploader Button */}
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute inset-0 z-30 bg-black/60 opacity-0 group-hover/img:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 cursor-pointer text-white text-3xs font-bold uppercase tracking-wider"
                  title="Change Dr. Virupaksha's Photo"
                >
                  <div className="p-2.5 bg-emerald-500 rounded-full text-slate-950 shadow-md">
                    <Camera className="w-5 h-5 text-slate-950" />
                  </div>
                  <span>Upload Photo</span>
                </button>

                {/* Hidden Input File */}
                <input 
                  type="file"
                  ref={fileInputRef}
                  onChange={handlePhotoUpload}
                  accept="image/*"
                  className="hidden"
                />

                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950/90 to-transparent p-4 text-center z-20">
                  <span className="text-sm font-bold text-white block">Dr. Virupaksha G (Dr. VG)</span>
                  <span className="text-3xs text-emerald-400 font-bold uppercase tracking-wider block">Medical Director, AIIMS Alumnus</span>
                </div>
              </div>
              <div className="flex justify-between items-center bg-slate-50 p-3.5 rounded-xl border border-slate-100 text-xs">
                <div>
                  <span className="block text-4xs uppercase text-slate-400 font-bold tracking-wider">Director's Pledge</span>
                  <p className="font-semibold text-slate-800 italic leading-snug">&ldquo;Pledged to serve the society with advanced, comprehensive, and compassionate vision care.&rdquo;</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section className="bg-slate-50 py-16 border-t border-b border-slate-100" id="benefits-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-bold uppercase text-emerald-600 tracking-wider">Why Choose Us</span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl" id="benefits-heading">
              Benefits with Disha Super Speciality Eye Hospital
            </h2>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed font-medium">
              We are dedicated to providing world-class eye care with a focus on precision, compassion, and innovation. Our hospital is equipped with the latest technology and a team of highly experienced ophthalmologists, ensuring the highest standard of treatment for all eye conditions.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Qualified Doctors */}
            <div className="bg-white rounded-2xl border border-slate-100 p-6 sm:p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 flex flex-col sm:flex-row items-start gap-5" id="benefit-qualified-doctors">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <UserCheck className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-slate-900">Qualified Doctors</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Our team of highly qualified and experienced eye specialists is committed to delivering exceptional eye care. Our doctors are trained in the latest advancements in ophthalmology and specialize in diagnosing, treating, and preventing various eye conditions.
                </p>
              </div>
            </div>

            {/* Modern Equipment */}
            <div className="bg-white rounded-2xl border border-slate-100 p-6 sm:p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 flex flex-col sm:flex-row items-start gap-5" id="benefit-modern-equipment">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <Cpu className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-slate-900">Modern Equipment</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  We believe that advanced technology plays a crucial role in delivering accurate diagnoses and effective treatments. Our hospital is equipped with cutting-edge ophthalmic instruments that enable our specialists to provide world-class eye care with precision and efficiency.
                </p>
              </div>
            </div>

            {/* Emergency Help */}
            <div className="bg-white rounded-2xl border border-slate-100 p-6 sm:p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 flex flex-col sm:flex-row items-start gap-5" id="benefit-emergency-help">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <Activity className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-slate-900">Emergency Help</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  We understand that eye emergencies can happen anytime and require urgent medical attention. Our specialized emergency eye care team is available 24/7 to provide immediate treatment for critical eye conditions and injuries.
                </p>
              </div>
            </div>

            {/* Individual Approach */}
            <div className="bg-white rounded-2xl border border-slate-100 p-6 sm:p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 flex flex-col sm:flex-row items-start gap-5" id="benefit-individual-approach">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <Heart className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-slate-900">Individual Approach</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  We believe that every patient is unique, and so are their eye care needs. That’s why we follow an individualized approach, ensuring that each person receives customized treatment and personal attention for the best possible vision outcomes.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* COST CALCULATOR PROMOTION SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-blue-900 to-emerald-800 text-white rounded-3xl p-8 md:p-12 shadow-xl relative overflow-hidden">
          {/* background decoration blobs */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl -mr-20 -mt-20"></div>
          <div className="absolute bottom-0 left-0 w-60 h-60 bg-emerald-400/10 rounded-full blur-2xl -ml-20 -mb-20"></div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center space-x-2 bg-emerald-500/20 border border-emerald-400/20 text-emerald-300 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                <Calculator className="w-3.5 h-3.5 mr-1" />
                Live Pricing Transparency
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight text-white">
                Eye Surgery &amp; Treatment <span className="text-emerald-400">Cost Calculator</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                We believe healthcare should be clear and predictable. Plan your surgical budget in advance using our interactive estimator. Select premium Intraocular Lenses (IOLs), evaluate laser technologies (Contoura/Femto), and check pre-approved Swasthya Sathi or corporate cashless TPA coverage live.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold text-slate-100">
                <div className="flex items-center space-x-2">
                  <span className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold">✓</span>
                  <span>Compare rates across all Disha clinics</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold">✓</span>
                  <span>Calculate Swasthya Sathi &amp; TPA shares</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold">✓</span>
                  <span>Itemized surgeon, OT, and lens pricing</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold">✓</span>
                  <span>Book direct specialist diagnostic checks</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => setCurrentTab('cost-calculator')}
                  className="inline-flex items-center justify-center px-6 py-3.5 bg-emerald-500 text-slate-950 font-extrabold rounded-xl text-sm transition-all hover:bg-emerald-400 hover:scale-102 shadow-lg shadow-emerald-500/10 cursor-pointer"
                  id="home-cost-calc-cta"
                >
                  <Coins className="w-4 h-4 mr-2" />
                  Calculate Your Eye Surgery Cost
                  <ArrowRight className="w-4 h-4 ml-2" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
              <span className="text-3xs uppercase tracking-widest text-emerald-400 font-extrabold block">Example Estimate</span>
              
              <div className="space-y-3 divide-y divide-white/5 text-xs text-slate-300 font-medium font-mono">
                <div className="flex justify-between items-center pb-2">
                  <span>Standard Cataract (Phaco)</span>
                  <span className="font-extrabold text-white">₹ 16,500</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span>Imported Foldable UV IOL Lens</span>
                  <span className="font-extrabold text-white">+ ₹ 8,500</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span>Modular OT Daycare Charges</span>
                  <span className="font-extrabold text-white">+ ₹ 6,500</span>
                </div>
                <div className="flex justify-between items-center py-2 text-emerald-400 font-bold">
                  <span>Swasthya Sathi Govt Card Share</span>
                  <span>- ₹ 20,000</span>
                </div>
                <div className="flex justify-between items-center pt-3 text-sm font-extrabold text-white">
                  <span>Estimated Out-of-Pocket</span>
                  <span className="text-lg text-emerald-400">₹ 11,500</span>
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 p-3 rounded-xl text-4xs text-slate-400 leading-normal">
                * Note: Exact surgery pricing is finalized by ophthalmologists post corneal topography, OCT, and biological biometry checks at admission counters.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SERVICES MODULE PREVIEW */}
      <section className="bg-slate-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase text-emerald-600 tracking-wider">World-Class Eye Specialities</span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Specialized Care for All Age Groups</h2>
            <p className="text-sm text-slate-500">From advanced stitchless micro-cataract laser procedures to pediatric vision rehabilitation and dry eye solutions.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.slice(0, 6).map((service) => {
              // Map icon string to actual Lucide Icon
              const getIcon = (iconStr: string) => {
                switch (iconStr) {
                  case 'Eye': return <Eye className="w-6 h-6 text-emerald-600" />;
                  case 'Zap': return <Zap className="w-6 h-6 text-emerald-600" />;
                  case 'Activity': return <Activity className="w-6 h-6 text-emerald-600" />;
                  case 'Droplet': return <Droplet className="w-6 h-6 text-emerald-600" />;
                  default: return <Heart className="w-6 h-6 text-emerald-600" />;
                }
              };

              return (
                <div 
                  key={service.id} 
                  className="bg-white rounded-2xl border border-slate-100 p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center group-hover:bg-emerald-500 transition-colors duration-300 mr-4">
                    <span className="group-hover:text-white transition-colors">
                      {getIcon(service.icon)}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mt-4 group-hover:text-blue-900 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-500 mt-2 line-clamp-3">
                    {service.description}
                  </p>
                  
                  <ul className="mt-4 space-y-1.5 text-xs text-slate-600">
                    {service.benefits.slice(0, 2).map((b, i) => (
                      <li key={i} className="flex items-center">
                        <Check className="w-3.5 h-3.5 text-emerald-500 mr-2 shrink-0" />
                        <span className="truncate">{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-4 border-t border-slate-50">
                    <button 
                      onClick={() => setCurrentTab('services')} 
                      className="inline-flex items-center text-xs font-bold text-emerald-600 hover:text-blue-900 transition-colors"
                    >
                      Learn More details
                      <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center pt-4">
            <button 
              onClick={() => setCurrentTab('services')} 
              className="inline-flex items-center justify-center px-6 py-3 border border-slate-300 hover:border-emerald-500 text-slate-700 hover:text-emerald-600 font-semibold rounded-lg text-sm transition-all"
              id="home-all-services-btn"
            >
              View All 10 eye Speciality Services
            </button>
          </div>

        </div>
      </section>

      {/* 5. APPOINTMENT MANAGEMENT QUICK BOOKING WORKFLOW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="appointment-booking-section">
        <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-2xl relative text-white border border-slate-800">
          <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=1200')] bg-cover"></div>
          
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-12 p-8 sm:p-12">
            
            <div className="lg:col-span-5 space-y-6 lg:border-r lg:border-white/10 lg:pr-12">
              <span className="text-xs font-bold uppercase text-emerald-400 tracking-wider">Fast Booking Channel</span>
              <h2 className="text-3xl font-extrabold tracking-tight">Schedule Your Eye Consult</h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Book a standard OPD consult, online video/audio tele-consultation, or eye screen easily. Fill the quick form and receive immediate SMS and WhatsApp confirmations instantly!
              </p>
              
              <div className="space-y-4 pt-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-sm shrink-0">1</div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Choose Branch &amp; Doctor</h4>
                    <p className="text-xs text-slate-400">Identify nearest specialized clinical center.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-sm shrink-0">2</div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Set Date &amp; Slot</h4>
                    <p className="text-xs text-slate-400">Pickup preferred timing according to doctor slots.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-sm shrink-0">3</div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Instant SMS Confirmation</h4>
                    <p className="text-xs text-slate-400">Our systems verify clinical schedules and alert you.</p>
                  </div>
                </div>
              </div>

              {/* Alert note regarding Teleconsultation */}
              <div className="p-4 bg-blue-950/80 border border-blue-900/50 rounded-xl text-xs space-y-1">
                <span className="font-semibold text-emerald-400">🖥️ Online Tele-Ophthalmology Available</span>
                <p className="text-slate-400">Choose Video / Chat Consultation for follow-ups. A secure meeting link is auto-generated inside patient portals.</p>
              </div>
            </div>

            {/* Quick Booking Form */}
            <div className="lg:col-span-7 bg-white/5 backdrop-blur-xs p-6 sm:p-8 rounded-2xl border border-white/10">
              
              {isSuccess ? (
                <div className="text-center py-12 space-y-4 animate-scaleUp">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center">
                    <Check className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold">Booking Request Submitted!</h3>
                  <p className="text-sm text-slate-300 max-w-md mx-auto">
                    We have successfully registered your request. An automated status check SMS and WhatsApp verification have been delivered!
                  </p>
                  <div className="pt-4">
                    <button 
                      onClick={() => {
                        setIsSuccess(false);
                        setCurrentTab('patient-portal');
                      }}
                      className="px-6 py-2 bg-emerald-500 text-slate-950 font-bold rounded-lg text-sm hover:bg-emerald-400 transition-colors"
                    >
                      Access Patient Portal Dashboard
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-4 text-slate-800">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name *</label>
                      <input 
                        type="text" 
                        required 
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                        placeholder="e.g. Anusha Sen"
                        className="w-full bg-slate-950/50 border border-slate-800 focus:border-emerald-500 rounded-lg px-3 py-2 text-sm text-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Mobile Number *</label>
                      <input 
                        type="tel" 
                        required 
                        value={mobileNumber}
                        onChange={(e) => setMobileNumber(e.target.value)}
                        placeholder="e.g. +91 98300 12345"
                        className="w-full bg-slate-950/50 border border-slate-800 focus:border-emerald-500 rounded-lg px-3 py-2 text-sm text-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Email Address *</label>
                      <input 
                        type="email" 
                        required 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. anusha@gmail.com"
                        className="w-full bg-slate-950/50 border border-slate-800 focus:border-emerald-500 rounded-lg px-3 py-2 text-sm text-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Consultation Mode</label>
                      <select 
                        value={consultType} 
                        onChange={(e: any) => setConsultType(e.target.value)}
                        className="w-full bg-slate-950/50 border border-slate-800 focus:border-emerald-500 rounded-lg px-3 py-2 text-sm text-white focus:outline-none"
                      >
                        <option value="In-Person">🏥 Clinic Visit (In-Person)</option>
                        <option value="Video">🖥️ Online Video Consultation</option>
                        <option value="Audio">📞 Online Audio Consultation</option>
                        <option value="Chat">💬 Online Chat Consultation</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Disha Branch Office *</label>
                      <select 
                        value={selectedBranch}
                        onChange={(e) => setSelectedBranch(e.target.value)}
                        className="w-full bg-slate-950/50 border border-slate-800 focus:border-emerald-500 rounded-lg px-3 py-2 text-sm text-white focus:outline-none"
                      >
                        {branches.map(b => (
                          <option key={b.id} value={b.id}>{b.name}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Ophthalmologist *</label>
                      <select 
                        value={selectedDoctor}
                        onChange={(e) => setSelectedDoctor(e.target.value)}
                        className="w-full bg-slate-950/50 border border-slate-800 focus:border-emerald-500 rounded-lg px-3 py-2 text-sm text-white focus:outline-none"
                      >
                        {doctors.map(d => (
                          <option key={d.id} value={d.id}>{d.name} ({d.specialization})</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {activeDoctorObj && (
                    <div className="bg-slate-950/40 border border-slate-800/60 p-3 rounded-lg text-[11px] text-emerald-400 flex justify-between items-center">
                      <span>🩺 Dr. Qualification: {activeDoctorObj.qualification}</span>
                      <span>Experience: {activeDoctorObj.experience} years</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Appointment Date *</label>
                      <input 
                        type="date" 
                        required 
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full bg-slate-950/50 border border-slate-800 focus:border-emerald-500 rounded-lg px-3 py-2 text-sm text-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Time Slot *</label>
                      <select 
                        value={timeSlot}
                        onChange={(e) => setTimeSlot(e.target.value)}
                        className="w-full bg-slate-950/50 border border-slate-800 focus:border-emerald-500 rounded-lg px-3 py-2 text-sm text-white focus:outline-none"
                      >
                        <option value="09:00 - 09:30 AM">09:00 - 09:30 AM</option>
                        <option value="09:30 - 10:00 AM">09:30 - 10:00 AM</option>
                        <option value="10:00 - 10:30 AM">10:00 - 10:30 AM</option>
                        <option value="10:30 - 11:00 AM">10:30 - 11:00 AM</option>
                        <option value="11:00 - 11:30 AM">11:00 - 11:30 AM</option>
                        <option value="11:30 - 12:00 PM">11:30 - 12:00 PM</option>
                        <option value="12:00 - 12:30 PM">12:00 - 12:30 PM</option>
                        <option value="12:30 - 01:00 PM">12:30 - 01:00 PM</option>
                        <option value="01:00 - 01:30 PM">01:00 - 01:30 PM</option>
                        <option value="01:30 - 02:00 PM">01:30 - 02:00 PM</option>
                        <option value="02:00 - 02:30 PM">02:00 - 02:30 PM</option>
                        <option value="02:30 - 03:00 PM">02:30 - 03:00 PM</option>
                        <option value="03:00 - 03:30 PM">03:00 - 03:30 PM</option>
                        <option value="03:30 - 04:00 PM">03:30 - 04:00 PM</option>
                        <option value="04:00 - 04:30 PM">04:00 - 04:30 PM</option>
                        <option value="04:30 - 05:00 PM">04:30 - 05:00 PM</option>
                        <option value="05:00 - 05:30 PM">05:00 - 05:30 PM</option>
                        <option value="05:30 - 06:00 PM">05:30 - 06:00 PM</option>
                        <option value="06:00 - 06:30 PM">06:00 - 06:30 PM</option>
                        <option value="06:30 - 07:00 PM">06:30 - 07:00 PM</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Describe Symptoms (Optional)</label>
                    <textarea 
                      rows={2}
                      value={symptoms}
                      onChange={(e) => setSymptoms(e.target.value)}
                      placeholder="e.g. constant dryness, difficulty in night reading, sudden floaters..."
                      className="w-full bg-slate-950/50 border border-slate-800 focus:border-emerald-500 rounded-lg px-3 py-2 text-sm text-white focus:outline-none resize-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button 
                      type="submit" 
                      className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold rounded-lg text-sm transition-all cursor-pointer"
                      id="submit-booking-btn"
                    >
                      Book Confirmed Consultation Slot
                    </button>
                  </div>
                </form>
              )}

            </div>

          </div>
        </div>
      </section>

      {/* 6. DOCTORS PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end space-y-4 md:space-y-0">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs font-bold uppercase text-emerald-600 tracking-wider">Clinical Faculty Leaders</span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Meet Our Eye Specialists</h2>
            <p className="text-sm text-slate-500">Board-certified ophthalmologists with specialized international fellowships.</p>
          </div>
          <button 
            onClick={() => setCurrentTab('doctors')} 
            className="flex items-center text-sm font-bold text-blue-900 hover:text-emerald-600 transition-colors"
          >
            Filter by availability schedules
            <ArrowRight className="w-4 h-4 ml-1.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {doctors.slice(0, 4).map((doc) => (
            <div 
              key={doc.id}
              className="bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              <div className="h-56 overflow-hidden relative">
                <img 
                  src={doc.image} 
                  alt={doc.name} 
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute bottom-3 left-3 bg-blue-900 text-white text-3xs font-extrabold uppercase px-2 py-0.5 rounded-full">
                  {doc.specialization}
                </span>
              </div>
              <div className="p-5 space-y-2">
                <h3 className="font-bold text-slate-900 text-base">{doc.name}</h3>
                <p className="text-xs text-slate-500 font-medium">{doc.qualification}</p>
                <div className="flex items-center text-xs text-slate-600 space-x-2">
                  <span className="text-emerald-600 font-bold">{doc.rating} ★</span>
                  <span>•</span>
                  <span>{doc.experience} Years Exp</span>
                </div>
                <div className="pt-3 border-t border-slate-50 flex items-center justify-between">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Available Weekly</span>
                  <button 
                    onClick={() => {
                      setSelectedDoctor(doc.id);
                      const element = document.getElementById('appointment-booking-section');
                      element?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-xs text-emerald-600 font-bold hover:text-blue-900 transition-colors"
                  >
                    Select &amp; Book
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. TESTIMONIALS SECTION */}
      <section className="bg-slate-900 py-16 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase text-emerald-400 tracking-wider">Patient Journeys</span>
            <h2 className="text-3xl font-extrabold text-white">Loved By Over 1 Million Patients</h2>
            <p className="text-sm text-slate-400">Discover how Disha has restored comfort, focus, and clarity to people across India.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <div 
                key={i} 
                className="bg-slate-850 p-6 rounded-2xl border border-slate-800 space-y-4 hover:border-emerald-500/20 transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <span className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-3xs font-extrabold uppercase px-2 py-0.5 rounded">
                    {t.tag}
                  </span>
                  <span className="text-emerald-400 text-sm">★★★★★</span>
                </div>
                <p className="text-slate-300 text-sm italic leading-relaxed">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div>
                  <h4 className="font-bold text-white text-sm">{t.name}</h4>
                  <span className="text-xs text-slate-500">{t.role}</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 8. HEALTH TIPS & ACCORDION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        <div className="lg:col-span-5 space-y-4">
          <span className="text-xs font-bold uppercase text-emerald-600 tracking-wider">Preventative Ophthalmology</span>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Nurture Your Sight: Interactive Health Tips
          </h2>
          <p className="text-sm text-slate-500 leading-relaxed">
            Your eyes undergo constant stress from glare, fatigue, and environmental dry parameters. Protect your vision daily with clinical insights curated by our medical board.
          </p>
          <div className="p-4 bg-emerald-50/80 border border-emerald-100 rounded-xl flex items-start space-x-3 text-xs text-emerald-850 leading-relaxed">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <strong>Regular screening is vital:</strong> If you are over age 40, undergo screen testing once a year to detect early onset of Glaucoma and Macular parameters.
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-4">
          {HEALTH_TIPS.map((tip, idx) => (
            <div 
              key={idx} 
              className="bg-white border border-slate-100 rounded-xl p-5 shadow-xs hover:border-emerald-500/20 transition-all duration-300"
            >
              <h3 className="font-bold text-slate-900 text-base flex items-center">
                <span className="w-6 h-6 rounded-md bg-emerald-50 text-emerald-600 text-xs font-bold flex items-center justify-center mr-3 shrink-0">
                  {idx + 1}
                </span>
                {tip.title}
              </h3>
              <p className="text-sm text-slate-500 mt-2 ml-9 leading-relaxed">
                {tip.text}
              </p>
            </div>
          ))}
        </div>

      </section>

      {/* 9. INSURANCE PARTNERS */}
      <section className="bg-slate-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center">
            <span className="text-xs font-bold uppercase text-slate-500 tracking-wider">Cashless TPA Network</span>
            <h2 className="text-xl font-bold text-slate-900 mt-1">Our Supported Insurance &amp; Cashless Partners</h2>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {INSURANCE_PARTNERS.map((partner, i) => (
              <div 
                key={i}
                className="bg-white rounded-xl border border-slate-200/60 p-4 flex flex-col items-center justify-center text-center hover:border-blue-900/20 transition-all"
              >
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center font-bold text-xs text-blue-900 mb-2">
                  🛡️
                </div>
                <span className="text-xs font-bold text-slate-800 tracking-tight">{partner.name}</span>
                <span className="text-3xs text-emerald-600 font-semibold mt-1">Cashless Claim Active</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. BRANCHES (MULTI-BRANCH NETWORK) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12" id="branches-locations">
        
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase text-emerald-600 tracking-wider">Regional Access Network</span>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Our Specialized Eye Branches</h2>
          <p className="text-sm text-slate-500">Locate our branches in West Bengal. Fully equipped with in-house diagnostic labs, operating rooms, and optical stores.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {branches.map((b) => (
            <div 
              key={b.id} 
              className="bg-white rounded-2xl border border-slate-100 p-6 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-900 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-blue-900" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">{b.name}</h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{b.address}</p>
                </div>
              </div>
              
              <div className="pt-6 mt-6 border-t border-slate-100 space-y-2 text-xs">
                <div className="flex items-center text-slate-600">
                  <span className="font-semibold text-slate-800 mr-2">Phone:</span>
                  <span>{b.phone}</span>
                </div>
                <div className="flex items-center text-slate-600">
                  <span className="font-semibold text-slate-800 mr-2">Email:</span>
                  <span className="truncate">{b.email}</span>
                </div>
                <div className="pt-3">
                  <button 
                    onClick={() => {
                      setSelectedBranch(b.id);
                      const element = document.getElementById('appointment-booking-section');
                      element?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full py-2 bg-slate-50 hover:bg-emerald-50 hover:text-emerald-700 text-slate-700 font-bold rounded-lg text-xs transition-colors"
                  >
                    Select Branch
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* 11. CONTACT INFORMATION & DIRECT INQUIRY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-100 rounded-3xl p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-bold uppercase text-emerald-600 tracking-wider">Quick Inquiry desk</span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Get in Touch with Our Clinical Coordinators
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Have questions regarding surgery costs, scheduling, cashless TPA approval guidelines, or job vacancies? Write to us, or trigger a direct WhatsApp session instantly.
            </p>
            
            <div className="space-y-4 pt-4 text-slate-800">
              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-sm">Administrative Contact</h4>
                  <p className="text-xs text-slate-500">+91 93800 01455</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MessageSquare className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-sm">WhatsApp Care Line</h4>
                  <p className="text-xs text-slate-500">+91 93800 01455</p>
                </div>
              </div>
            </div>

            {/* Simulated WhatsApp Click Button */}
            <div className="pt-2">
              <a 
                href="https://wa.me/919380001455" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center px-4 py-2.5 bg-[#25D366] text-white font-bold rounded-xl text-xs transition-transform hover:scale-[1.02] cursor-pointer"
                id="whatsapp-chat-button"
              >
                <MessageSquare className="w-4 h-4 mr-1.5" />
                Open WhatsApp Live Assistance Desk
              </a>
            </div>
          </div>

          {/* Quick Inquiry Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/80 shadow-xs">
            <h3 className="text-lg font-bold text-slate-900 mb-4">Submit Online Inquiry</h3>
            
            {inquirySent ? (
              <div className="text-emerald-700 bg-emerald-50 border border-emerald-200 p-4 rounded-xl text-xs font-semibold flex items-center">
                <Check className="w-4 h-4 mr-2" />
                Your inquiry has been logged! Our patient relations manager will email you within 2 business hours.
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="space-y-4 text-slate-700">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-2xs font-semibold text-slate-600 mb-1">Your Full Name *</label>
                    <input 
                      type="text" 
                      required
                      value={inquiryName}
                      onChange={(e) => setInquiryName(e.target.value)}
                      placeholder="e.g. Somnath Chatterjee"
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-2xs font-semibold text-slate-600 mb-1">Email Address *</label>
                    <input 
                      type="email" 
                      required
                      value={inquiryEmail}
                      onChange={(e) => setInquiryEmail(e.target.value)}
                      placeholder="e.g. somnath@gmail.com"
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-2xs font-semibold text-slate-600 mb-1">Your Message or Inquiry Details *</label>
                  <textarea 
                    rows={3} 
                    required
                    value={inquiryMsg}
                    onChange={(e) => setInquiryMsg(e.target.value)}
                    placeholder="Describe surgery queries, insurance validation, or clinical symptoms details here..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-emerald-500 resize-none"
                  />
                </div>

                <div>
                  <button 
                    type="submit" 
                    className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg text-xs tracking-wider uppercase cursor-pointer"
                  >
                    Submit Clinical Inquiry
                  </button>
                </div>
              </form>
            )}

          </div>

        </div>
      </section>

    </div>
  );
};
