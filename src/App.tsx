/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { HospitalProvider } from './context/HospitalContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { DoctorWelcomeModal } from './components/DoctorWelcomeModal';

// Views
import { HomeView } from './views/HomeView';
import { AboutView } from './views/AboutView';
import { ServicesView } from './views/ServicesView';
import { DoctorsView } from './views/DoctorsView';
import { BlogView } from './views/BlogView';
import { GalleryView } from './views/GalleryView';
import { ContactView } from './views/ContactView';
import { OpticalStoreView } from './views/OpticalStoreView';
import { PatientPortalView } from './views/PatientPortalView';
import { DoctorPortalView } from './views/DoctorPortalView';
import { AdminPortalView } from './views/AdminPortalView';
import { CostCalculatorView } from './views/CostCalculatorView';

function AppContent() {
  const [currentTab, setCurrentTab] = useState<string>('home');

  // Scroll to top on tab changes and perform SEO for each page
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });

    const seoConfig: { [key: string]: { title: string; description: string } } = {
      'home': {
        title: 'Disha Eye Hospital | Your Vision, Our Mission - Top Eye Care',
        description: 'Disha Eye Hospital is Eastern India\'s premier eye care destination, providing world-class cataract surgeries, cornea, retina, glaucoma care & optical stores.'
      },
      'cost-calculator': {
        title: 'Eye Surgery & Treatment Cost Calculator | Disha Eye Hospital',
        description: 'Calculate live itemized pricing, lens premiums, surgical machine technology options, hospital room daycare plans, and insurance TPA coverage in West Bengal.'
      },
      'about': {
        title: 'About Us | Disha Eye Hospital - Leading Ophthalmologists',
        description: 'Learn about Disha Eye Hospital\'s legacy of curing blindness, our founding mission by Dr. Debasish Bhattacharya, and our cutting-edge clinical infrastructure.'
      },
      'services': {
        title: 'Clinical Services | Cataract, Cornea, LASIK & Retina | Disha Eye Hospital',
        description: 'Explore comprehensive clinical ophthalmology services at Disha, including laser vision correction, pediatric ophthalmology, glaucoma management, and retina screens.'
      },
      'doctors': {
        title: 'Expert Surgeons & Doctors | Meet Our Team | Disha Eye Hospital',
        description: 'Consult our panel of top ophthalmic surgeons, cornea specialists, and retina experts across Barrackpore, Salt Lake, and regional West Bengal branches.'
      },
      'blog': {
        title: 'Eye Health Blog & Medical News | Disha Eye Hospital',
        description: 'Read the latest eye health guidelines, insights on computer vision syndrome, cataract treatment schedules, and clinical advancements written by doctors.'
      },
      'gallery': {
        title: 'Our Clinical Facilities & Community Campaigns Gallery | Disha Eye Hospital',
        description: 'Take a virtual tour of our state-of-the-art operation theaters, diagnostic suites, and free community outreach health camps conducted in remote locations.'
      },
      'contact': {
        title: 'Contact Us & Book Appointments | Disha Eye Hospital Branches',
        description: 'Get in touch with our helpline, find detailed addresses, active branch phones, map locations, and contact forms for all Disha Eye Hospital branches.'
      },
      'optical': {
        title: 'Optical Store & Vision Center | Frames & Contact Lenses | Disha Eye Hospital',
        description: 'Shop premium eyeglasses, high-index prescription lenses, modern sunglasses, and contact lens solutions online with certified ophthalmologist accuracy.'
      },
      'patient-portal': {
        title: 'Secure Patient Portal & Electronic Medical Records | Disha Eye Hospital',
        description: 'Access your electronic health records (EMR), download active doctor prescriptions, view finalized lab diagnostic reports, and manage booking history.'
      },
      'doctor-portal': {
        title: 'Ophthalmic Consultant Dashboard & EMR Console | Disha Eye Hospital',
        description: 'Secure clinical login for authorized Disha surgeons to manage active OPD schedules, compile digital prescriptions, and record surgical records.'
      },
      'admin': {
        title: 'Enterprise Cockpit & Hospital Administration | Disha Eye Hospital',
        description: 'Enterprise administration control panel to coordinate multi-branch resources, audit security access streams, and approve medical cashless claims.'
      }
    };

    const config = seoConfig[currentTab] || seoConfig['home'];
    document.title = config.title;

    // Set or update meta description tag
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', config.description);
  }, [currentTab]);

  const renderActiveView = () => {
    switch (currentTab) {
      case 'home':
        return <HomeView setCurrentTab={setCurrentTab} />;
      case 'about':
        return <AboutView />;
      case 'services':
        return <ServicesView setCurrentTab={setCurrentTab} />;
      case 'doctors':
        return <DoctorsView setCurrentTab={setCurrentTab} />;
      case 'blog':
        return <BlogView />;
      case 'gallery':
        return <GalleryView />;
      case 'contact':
        return <ContactView />;
      case 'optical':
        return <OpticalStoreView />;
      case 'cost-calculator':
        return <CostCalculatorView />;
      case 'patient-portal':
        return <PatientPortalView />;
      case 'doctor-portal':
        return <DoctorPortalView />;
      case 'admin':
        return <AdminPortalView />;
      default:
        return <HomeView setCurrentTab={setCurrentTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between" id="app-root-layout">
      <DoctorWelcomeModal />
      <div>
        <Navbar currentTab={currentTab} setCurrentTab={setCurrentTab} />
        <main className="min-h-[70vh]">
          {renderActiveView()}
        </main>
      </div>
      
      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/919380001455"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-3.5 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center cursor-pointer group hover:bg-[#20ba5a]"
        title="Chat with Disha Eye Hospital on WhatsApp"
        id="floating-whatsapp-widget"
      >
        <svg
          className="w-6 h-6 fill-current text-white"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.517 2.266 2.27 3.51 5.284 3.508 8.484-.003 6.66-5.338 12-11.948 12-2.007-.001-3.98-.502-5.734-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436.002 9.858-4.42 9.86-9.86.001-2.636-1.023-5.115-2.885-6.979C16.561 1.9 14.084.877 11.45.875 6.015.873 1.593 5.295 1.591 10.735c-.001 1.637.498 3.238 1.449 4.822l-.973 3.55 3.639-.954zM17.152 14.1c-.28-.14-1.656-.817-1.913-.91-.257-.093-.443-.14-.629.14-.186.28-.72.91-.882 1.096-.162.186-.324.21-.604.07-.28-.14-1.183-.436-2.253-1.391-.832-.742-1.393-1.658-1.556-1.938-.163-.28-.017-.431.123-.571.126-.126.28-.327.42-.49.14-.163.187-.28.28-.467.094-.187.047-.35-.023-.49-.07-.14-.629-1.517-.862-2.078-.227-.547-.456-.473-.629-.481-.163-.008-.35-.01-.537-.01-.187 0-.49.07-.747.35-.257.28-.981.958-.981 2.337 0 1.378 1.002 2.71 1.143 2.897.14.187 1.972 3.01 4.777 4.218.667.288 1.188.46 1.594.59.67.213 1.281.183 1.763.11.537-.08 1.656-.677 1.888-1.332.233-.655.233-1.216.163-1.332-.07-.116-.257-.186-.537-.326z" />
        </svg>
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 ease-in-out text-xs font-bold whitespace-nowrap">
          WhatsApp Chat
        </span>
      </a>

      <Footer setCurrentTab={setCurrentTab} />
    </div>
  );
}

export default function App() {
  return (
    <HospitalProvider>
      <AppContent />
    </HospitalProvider>
  );
}
