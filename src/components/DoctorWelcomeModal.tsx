import React, { useState, useEffect, useRef } from 'react';
import { X, Award, MapPin, Sparkles, AlertCircle, Play, Pause, Clock, Camera, Upload } from 'lucide-react';

interface DoctorWelcomeModalProps {
  onClose?: () => void;
}

export function DoctorWelcomeModal({ onClose }: DoctorWelcomeModalProps) {
  const [isOpen, setIsOpen] = useState(true);
  const [timeLeft, setTimeLeft] = useState(12); // 12 seconds countdown
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  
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

  useEffect(() => {
    if (!isOpen) return;

    if (!isPaused && timeLeft > 0) {
      timerRef.current = setTimeout(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      handleClose();
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [timeLeft, isPaused, isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    if (onClose) onClose();
  };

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

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md transition-all duration-500 animate-fade-in">
      <div 
        className="relative bg-white rounded-3xl overflow-hidden shadow-2xl border border-emerald-100 max-w-4xl w-full flex flex-col md:flex-row transform transition-all duration-500 scale-100 md:max-h-[85vh]"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        id="welcome-announcement-modal"
      >
        {/* Decorative badge header for mobile */}
        <div className="absolute top-4 left-4 z-20 md:hidden bg-emerald-500 text-slate-950 text-3xs font-extrabold uppercase px-2.5 py-1 rounded-full flex items-center shadow-md">
          <Sparkles className="w-3 h-3 mr-1 text-slate-950 animate-pulse" />
          Founder &amp; Medical Director
        </div>

        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 z-30 bg-slate-900/10 hover:bg-slate-900/20 text-slate-800 p-2 rounded-full transition-all hover:scale-105 cursor-pointer"
          title="Close announcement"
          aria-label="Close"
          id="close-welcome-modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Side: Doctor Photo & Badging */}
        <div className="w-full md:w-5/12 bg-slate-950 text-white relative flex flex-col justify-between p-6 md:p-8 min-h-[280px] md:min-h-[420px] shrink-0 overflow-hidden">
          {/* Background decoration lines */}
          <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px]"></div>
          <div className="absolute -bottom-10 -left-10 w-44 h-44 bg-emerald-500/10 rounded-full blur-2xl"></div>

          {/* Badge */}
          <div className="hidden md:inline-flex items-center space-x-1.5 bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider w-fit relative z-10">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            <span>Founder &amp; Medical Director</span>
          </div>

          {/* Doctor Portrait container with double border matching original photo feel */}
          <div className="relative mx-auto my-auto w-44 h-56 md:w-52 md:h-64 rounded-2xl border-4 border-blue-900 shadow-xl overflow-hidden group bg-slate-900">
            {/* Fallback pattern if image fails to load */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-slate-900 flex items-center justify-center">
              <span className="text-4xs text-slate-500 font-mono">DR. VIRUPAKSHA G</span>
            </div>
            
            {/* Dr. Virupaksha G Original Portrait Image */}
            <img 
              src={doctorPhoto} 
              alt="Dr. Virupaksha G" 
              className="w-full h-full object-cover relative z-10"
              onError={(e) => {
                // If standard photo fails, keep showing the stylized text
                e.currentTarget.style.display = 'none';
              }}
              referrerPolicy="no-referrer"
            />
            
            {/* Camera Overlay Uploader Button */}
            <button
              onClick={() => {
                setIsPaused(true);
                fileInputRef.current?.click();
              }}
              className="absolute inset-0 z-30 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 cursor-pointer text-white text-3xs font-bold uppercase tracking-wider"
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
            
            {/* Name Overlay inside image frame */}
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-3 text-center z-25">
              <span className="text-xs font-black tracking-wide block text-white">Dr. Virupaksha G</span>
              <span className="text-4xs text-emerald-400 font-extrabold uppercase tracking-widest block">MBBS, MD (AIIMS)</span>
            </div>
          </div>

          {/* Left Footer Credential label */}
          <div className="relative z-10 text-center md:text-left">
            <span className="text-3xs text-slate-400 uppercase tracking-widest block">Principal Ophthalmic Specialist</span>
            <span className="text-xs font-extrabold text-emerald-400">All India Institute of Medical Sciences (New Delhi)</span>
          </div>
        </div>

        {/* Right Side: Detailed Story and Welcoming Message */}
        <div className="w-full md:w-7/12 p-6 md:p-10 flex flex-col justify-between bg-slate-50 relative overflow-y-auto max-h-[50vh] md:max-h-none">
          <div className="space-y-6">
            <div className="space-y-1.5">
              <div className="flex items-center space-x-2 text-emerald-600 font-bold text-xs uppercase tracking-wider">
                <Award className="w-4 h-4 shrink-0" />
                <span>Special Medical Announcement</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight leading-tight">
                Welcome to Disha Super Speciality Eye Hospital
              </h3>
            </div>

            <div className="text-xs md:text-sm text-slate-700 leading-relaxed font-medium space-y-4 font-sans">
              <p>
                <strong className="text-slate-900 font-bold">Dr. Virupaksha G (Dr. VG)</strong>, a well-known <span className="text-emerald-700 font-extrabold">EYE SURGEON-SPECIALIST in Hubballi</span>, has established Disha Super Speciality Eye Hospital and pledge to serve the society.
              </p>
              <p>
                Our Medical Director, <strong className="text-slate-900 font-bold">Dr. Virupaksha G</strong>, graduated from the premier institute - <span className="bg-emerald-50 border border-emerald-150 px-1.5 py-0.5 rounded font-bold text-slate-900">AIIMS (All India Institute of Medical Sciences, New Delhi)</span>. Disha Super Speciality Eye Hospital is one of the foremost in the speciality in the region.
              </p>
              <p>
                A very well-equipped hospital with all the latest facilities for <strong className="text-emerald-700 font-bold">comprehensive EYE CARE</strong>, located right in the heart of the city near Old Court Circle in Deshpande Nagar Opposite to IDFC Bank (walkable distance from Kittur Rani Chennamma Circle).
              </p>
            </div>

            {/* Quick Location badge row */}
            <div className="flex flex-wrap gap-2 pt-1.5">
              <div className="inline-flex items-center bg-white border border-slate-200 px-3 py-1.5 rounded-lg text-3xs font-bold text-slate-600 shadow-3xs">
                <MapPin className="w-3.5 h-3.5 text-emerald-600 mr-1.5 shrink-0" />
                <span>Court Circle, Hubballi</span>
              </div>
              <div className="inline-flex items-center bg-white border border-slate-200 px-3 py-1.5 rounded-lg text-3xs font-bold text-slate-600 shadow-3xs">
                <AlertCircle className="w-3.5 h-3.5 text-emerald-600 mr-1.5 shrink-0" />
                <span>Opposite IDFC Bank</span>
              </div>
            </div>
          </div>

          {/* Announcement Footer with Auto-Close status */}
          <div className="mt-8 pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-3xs font-bold text-slate-500">
            {/* Auto-Close Indicator and Pause / Resume Toggle */}
            <div className="flex items-center space-x-3 bg-white px-3 py-1.5 rounded-xl border border-slate-200 shadow-3xs">
              <div className="flex items-center space-x-1.5 text-slate-600">
                <Clock className="w-3.5 h-3.5 text-emerald-600 animate-spin-slow" />
                <span>
                  {timeLeft > 0 ? `Closing automatically in ${timeLeft}s` : 'Closing...'}
                </span>
              </div>
              <div className="h-4 w-px bg-slate-200"></div>
              <button
                onClick={() => setIsPaused(!isPaused)}
                className="flex items-center space-x-1 text-emerald-600 hover:text-emerald-700 transition-colors cursor-pointer"
                title={isPaused ? "Resume auto-close countdown" : "Pause auto-close countdown"}
              >
                {isPaused ? (
                  <>
                    <Play className="w-3 h-3 fill-current" />
                    <span>Resume</span>
                  </>
                ) : (
                  <>
                    <Pause className="w-3 h-3 fill-current" />
                    <span>Pause</span>
                  </>
                )}
              </button>
            </div>

            {/* Manual Dismiss buttons */}
            <div className="flex items-center space-x-2 w-full sm:w-auto justify-end">
              <button
                onClick={() => setIsPaused(!isPaused)}
                className="px-3.5 py-2 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer hidden sm:block"
              >
                {isPaused ? "Unpause Timer" : "Keep Reading (Pause)"}
              </button>
              <button
                onClick={handleClose}
                className="w-full sm:w-auto px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold rounded-xl transition-all shadow-md shadow-emerald-500/10 cursor-pointer text-center text-xs uppercase tracking-wider"
              >
                Enter Site
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
