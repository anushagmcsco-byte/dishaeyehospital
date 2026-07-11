/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Mail, Phone, MapPin, Eye, Award, CheckCircle, Shield } from 'lucide-react';

interface FooterProps {
  setCurrentTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentTab }) => {
  return (
    <footer className="bg-slate-900 text-slate-300">
      
      {/* Certifications and Awards Ribbon */}
      <div className="bg-slate-850 border-b border-slate-800 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-xs text-slate-400">
          <div className="flex items-center space-x-6">
            <span className="font-semibold uppercase tracking-wider text-slate-300 flex items-center">
              <Award className="w-4 h-4 mr-1.5 text-yellow-500" /> Accreditation:
            </span>
            <span className="flex items-center">
              <CheckCircle className="w-3.5 h-3.5 mr-1 text-emerald-500" /> NABH Accredited Hospital
            </span>
            <span className="flex items-center">
              <CheckCircle className="w-3.5 h-3.5 mr-1 text-emerald-500" /> ISO 9001:2015 Certified
            </span>
            <span className="flex items-center text-blue-400">
              <Shield className="w-3.5 h-3.5 mr-1" /> NABL Certified Eye Labs
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-slate-400">🏆 Awards: Best Eye Care Chain (West Bengal Excellence, 2024 &amp; 2025)</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Column 1: Hospital Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              {/* Premium Disha Orange Diamond logo adapted for dark footer background */}
              <svg viewBox="0 0 200 185" className="h-20 w-auto transition-all duration-300" alt="Disha Eye Hospital Logo">
                {/* Orange Diamond rotated 45 deg */}
                <rect x="58" y="23" width="84" height="84" rx="4" transform="rotate(45, 100, 65)" fill="#f26522" />
                
                {/* High-Fidelity Eye Shape matching the brand image */}
                {/* Outer Black Contour of Eye */}
                <path d="M 68 47 Q 100 25 132 47 Q 100 69 68 47 Z" fill="#000000" />
                {/* Inner White of Eye */}
                <path d="M 72 47 Q 100 29 128 47 Q 100 65 72 47 Z" fill="#ffffff" />
                {/* Vibrant Mint-Green Iris */}
                <circle cx="100" cy="47" r="11.5" fill="#5aeecf" stroke="#000000" strokeWidth="1" />
                {/* Black Pupil */}
                <circle cx="100" cy="47" r="5" fill="#000000" />
                {/* Pupil Highlight */}
                <circle cx="98.2" cy="45.2" r="1.5" fill="#ffffff" />
                
                {/* 3D Drop Shadow layer for the tall 'DISHA' characters (Black Underlay) */}
                <g transform="translate(1.8, 1.8)" fill="#000000">
                  {/* D */}
                  <path d="M 72 67 H 78 C 82 67 84 71 84 81 C 84 91 82 95 78 95 H 72 Z M 75 71 V 91 H 77 C 80 91 81 87 81 81 C 81 75 80 71 77 71 Z" />
                  {/* I */}
                  <path d="M 84 67 H 90 V 69.5 H 88.5 V 92.5 H 90 V 95 H 84 V 92.5 H 85.5 V 69.5 H 84 Z" />
                  {/* S */}
                  <path d="M 103 70 C 103 68 101.5 67 98.5 67 C 95 67 93.5 69 93.5 71.5 C 93.5 74 95 75.5 98.5 77 C 101.5 78.5 103 80.5 103 84 C 103 91.5 99 95 93.5 95 C 92 95 90.5 94.5 90 94 L 90 89.5 C 91 90 92 90.5 93.5 90.5 C 96.5 90.5 98 89.5 98 86.5 C 98 84.5 96.5 83.5 93.5 82 C 90 80.5 88.5 78.5 88.5 75 C 88.5 69.5 92.5 67 98 67 C 99.8 67 101.5 67.5 103 68.5 Z" />
                  {/* H */}
                  <path d="M 106 67 H 108.5 V 78.5 H 112.5 V 67 H 115 V 95 H 112.5 V 81 H 108.5 V 95 H 106 Z" />
                  {/* A */}
                  <path d="M 123 67 L 128 95 H 125 L 124.2 90 H 121.8 L 121 95 H 118 Z M 123.8 86 L 123 81.5 L 122.2 86 Z" />
                </g>

                {/* Foreground crisp white text letters layer */}
                <g fill="#ffffff">
                  {/* D */}
                  <path d="M 72 67 H 78 C 82 67 84 71 84 81 C 84 91 82 95 78 95 H 72 Z M 75 71 V 91 H 77 C 80 91 81 87 81 81 C 81 75 80 71 77 71 Z" />
                  {/* I */}
                  <path d="M 84 67 H 90 V 69.5 H 88.5 V 92.5 H 90 V 95 H 84 V 92.5 H 85.5 V 69.5 H 84 Z" />
                  {/* S */}
                  <path d="M 103 70 C 103 68 101.5 67 98.5 67 C 95 67 93.5 69 93.5 71.5 C 93.5 74 95 75.5 98.5 77 C 101.5 78.5 103 80.5 103 84 C 103 91.5 99 95 93.5 95 C 92 95 90.5 94.5 90 94 L 90 89.5 C 91 90 92 90.5 93.5 90.5 C 96.5 90.5 98 89.5 98 86.5 C 98 84.5 96.5 83.5 93.5 82 C 90 80.5 88.5 78.5 88.5 75 C 88.5 69.5 92.5 67 98 67 C 99.8 67 101.5 67.5 103 68.5 Z" />
                  {/* H */}
                  <path d="M 106 67 H 108.5 V 78.5 H 112.5 V 67 H 115 V 95 H 112.5 V 81 H 108.5 V 95 H 106 Z" />
                  {/* A */}
                  <path d="M 123 67 L 128 95 H 125 L 124.2 90 H 121.8 L 121 95 H 118 Z M 123.8 86 L 123 81.5 L 122.2 86 Z" />
                </g>

                {/* Black pill shaped bar with subtle border for high-contrast visibility on dark background */}
                <rect x="6" y="128" width="188" height="23" rx="11.5" fill="#000000" stroke="#334155" strokeWidth="1" />
                {/* Capsule text */}
                <text x="100" y="144.5" fontFamily="'Inter', 'Helvetica Neue', sans-serif" fontWeight="800" fontSize="8.2" fill="#ffffff" letterSpacing="0.2" textAnchor="middle">SUPER SPECIALITY EYE HOSPITAL</text>

                {/* Subtitle with wide letter tracking in bright silver/white for dark footer */}
                <text x="100" y="172" fontFamily="'Inter', 'Helvetica Neue', sans-serif" fontWeight="600" fontSize="10.5" fill="#e2e8f0" letterSpacing="5" textAnchor="middle">RESTORING VISION</text>
              </svg>
              <div className="flex flex-col">
                <span className="font-bold text-white text-base tracking-wide leading-tight">Disha Eye Hospital</span>
                <span className="text-emerald-400 text-3xs font-extrabold uppercase tracking-widest mt-0.5">Restoring Vision</span>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Established in 1997, Disha Eye Hospital has been committed to providing premium, state-of-the-art ophthalmology diagnostics and surgeries with warmth and extreme dedication.
            </p>
            <p className="text-xs text-emerald-500 font-semibold tracking-wide">
              Your Vision, Our Mission.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-semibold text-white uppercase tracking-wider text-sm mb-4">Explore</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => setCurrentTab('about')} className="hover:text-emerald-400 transition-colors">
                  History &amp; Vision
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('services')} className="hover:text-emerald-400 transition-colors">
                  Ophthalmology Services
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('doctors')} className="hover:text-emerald-400 transition-colors">
                  Our Eye Specialists
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('cost-calculator')} className="hover:text-emerald-400 transition-colors font-semibold text-emerald-400">
                  ⚡ Surgery Cost Calculator
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('blog')} className="hover:text-emerald-400 transition-colors">
                  Health Blog &amp; Articles
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('gallery')} className="hover:text-emerald-400 transition-colors">
                  Photos &amp; Facilities
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('contact')} className="hover:text-emerald-400 transition-colors">
                  Locate Branches
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Top Services */}
          <div>
            <h3 className="font-semibold text-white uppercase tracking-wider text-sm mb-4">Eye Specialities</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>Cataract Micro-Surgery (MICS)</li>
              <li>Contoura Vision &amp; LASIK</li>
              <li>Vitreo-Retinal &amp; Macula Care</li>
              <li>Glaucoma Laser Perimetry</li>
              <li>Corneal Transplants &amp; C3R</li>
              <li>Pediatric Squint &amp; Lazy Eye</li>
            </ul>
          </div>

          {/* Column 4: Contact & Emergency */}
          <div className="space-y-4">
            <h3 className="font-semibold text-white uppercase tracking-wider text-sm mb-4">Contact Info</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start">
                <MapPin className="w-4 h-4 mr-2 text-emerald-500 shrink-0 mt-0.5" />
                <span>#52, "Vishnupriya Complex" 3rd Floor, Behind Vivekananda Hospital, HDFC Bank Road, (Beside Dr. Rajendra Duggani Hospital), Near Court Circle, Hubballi, Karnataka 580029</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-4 h-4 mr-2 text-emerald-500" />
                <span>+91 93800 01455</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-4 h-4 mr-2 text-emerald-500" />
                <span>dishaeye2014@gmail.com</span>
              </li>
              <li className="flex items-center">
                <a 
                  href="https://wa.me/919380001455" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center text-slate-300 hover:text-[#25D366] transition-colors"
                  id="footer-whatsapp-link"
                >
                  <svg className="w-4 h-4 mr-2 text-[#25D366] fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.517 2.266 2.27 3.51 5.284 3.508 8.484-.003 6.66-5.338 12-11.948 12-2.007-.001-3.98-.502-5.734-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436.002 9.858-4.42 9.86-9.86.001-2.636-1.023-5.115-2.885-6.979C16.561 1.9 14.084.877 11.45.875 6.015.873 1.593 5.295 1.591 10.735c-.001 1.637.498 3.238 1.449 4.822l-.973 3.55 3.639-.954zM17.152 14.1c-.28-.14-1.656-.817-1.913-.91-.257-.093-.443-.14-.629.14-.186.28-.72.91-.882 1.096-.162.186-.324.21-.604.07-.28-.14-1.183-.436-2.253-1.391-.832-.742-1.393-1.658-1.556-1.938-.163-.28-.017-.431.123-.571.126-.126.28-.327.42-.49.14-.163.187-.28.28-.467.094-.187.047-.35-.023-.49-.07-.14-.629-1.517-.862-2.078-.227-.547-.456-.473-.629-.481-.163-.008-.35-.01-.537-.01-.187 0-.49.07-.747.35-.257.28-.981.958-.981 2.337 0 1.378 1.002 2.71 1.143 2.897.14.187 1.972 3.01 4.777 4.218.667.288 1.188.46 1.594.59.67.213 1.281.183 1.763.11.537-.08 1.656-.677 1.888-1.332.233-.655.233-1.216.163-1.332-.07-.116-.257-.186-.537-.326z" />
                  </svg>
                  <span className="font-semibold text-[#25D366]">WhatsApp Chat Available</span>
                </a>
              </li>
            </ul>
            <div className="pt-2">
              <span className="block text-xs uppercase text-slate-500 font-bold tracking-wider mb-2">Emergency Eye Trauma</span>
              <div className="inline-flex items-center bg-red-950/50 border border-red-800 text-red-200 px-3.5 py-1.5 rounded-lg text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping mr-2"></span>
                24/7 Hotline: +91 93800 01455
              </div>
            </div>
          </div>

        </div>

        {/* Legal & SEO Text */}
        <div className="mt-12 pt-8 border-t border-slate-850 text-center text-xs text-slate-500 space-y-2">
          <p>© 2026 Disha Eye Hospital Group. All rights reserved.</p>
          <p className="max-w-2xl mx-auto leading-relaxed">
            Legal Disclaimer: Information provided on this portal is designed to support, not replace, the relationship that exists between a patient/site visitor and their existing ophthalmologist/eye doctor.
          </p>
        </div>
      </div>
    </footer>
  );
};
