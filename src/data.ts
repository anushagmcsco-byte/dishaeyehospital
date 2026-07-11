/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Doctor, Branch, OpticalProduct, BlogArticle, GalleryItem, JobOpening, HealthCamp } from './types';

export const BRANCHES: Branch[] = [
  {
    id: 'br-1',
    name: 'Disha Super Speciality Eye Hospital (Hubballi HQ)',
    address: '#52, "Vishnupriya Complex" 3rd Floor, Behind Vivekananda Hospital, HDFC Bank Road, (Beside Dr. Rajendra Duggani Hospital), Near Court Circle',
    city: 'Hubballi, Karnataka 580029',
    phone: '+91 93800 01455',
    email: 'dishaeye2014@gmail.com',
    coordinates: { lat: 15.353957, lng: 75.139955 }
  }
];

export const DOCTORS: Doctor[] = [
  {
    id: 'doc-1',
    name: 'Dr. Debasish Bhattacharya',
    specialization: 'Cataract Surgery',
    experience: 32,
    qualification: 'MBBS, MS (Ophthalmology), FRCS',
    availability: ['Mon 09:00 - 13:00', 'Wed 09:00 - 13:00', 'Fri 14:00 - 18:00'],
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400',
    branchId: 'br-1',
    rating: 4.9
  },
  {
    id: 'doc-2',
    name: 'Dr. Samar K. Basak',
    specialization: 'Cornea Care',
    experience: 28,
    qualification: 'MBBS, MD (AIIMS), DNB',
    availability: ['Tue 10:00 - 14:00', 'Thu 10:00 - 14:00', 'Sat 09:00 - 13:00'],
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400',
    branchId: 'br-1',
    rating: 4.8
  },
  {
    id: 'doc-3',
    name: 'Dr. Joyita Das',
    specialization: 'Pediatric Ophthalmology',
    experience: 15,
    qualification: 'MBBS, MS (Ophth), Fellow Pediatric Ophth',
    availability: ['Mon 14:00 - 18:00', 'Thu 14:00 - 18:00', 'Sat 14:00 - 18:00'],
    image: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=400',
    branchId: 'br-1',
    rating: 4.9
  },
  {
    id: 'doc-4',
    name: 'Dr. Ananya Sen',
    specialization: 'Glaucoma Treatment',
    experience: 18,
    qualification: 'MBBS, MS, Fellow Glaucoma (LVPEI)',
    availability: ['Tue 09:00 - 13:00', 'Wed 14:00 - 18:00', 'Fri 09:00 - 13:00'],
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
    branchId: 'br-1',
    rating: 4.7
  },
  {
    id: 'doc-5',
    name: 'Dr. Sourav Dutta',
    specialization: 'Retina Care',
    experience: 20,
    qualification: 'MBBS, MD, Fellow Vitreo-Retinal (Sankara Nethralaya)',
    availability: ['Mon 10:00 - 14:00', 'Wed 10:00 - 14:00', 'Sat 10:00 - 14:00'],
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400',
    branchId: 'br-1',
    rating: 4.8
  },
  {
    id: 'doc-6',
    name: 'Dr. Preeti Sharma',
    specialization: 'LASIK Surgery',
    experience: 12,
    qualification: 'MBBS, MS, Fellow Refractive Surgery',
    availability: ['Tue 14:00 - 18:00', 'Thu 09:00 - 13:00', 'Fri 14:00 - 18:00'],
    image: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=400',
    branchId: 'br-1',
    rating: 4.9
  },
  {
    id: 'doc-7',
    name: 'Dr. Amit Baranwal',
    specialization: 'Eye Trauma Care',
    experience: 16,
    qualification: 'MBBS, MS, FACS',
    availability: ['Mon 09:00 - 17:00', 'Wed 09:00 - 17:00', 'Fri 09:00 - 17:00'],
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400',
    branchId: 'br-1',
    rating: 4.6
  }
];

export const SERVICES = [
  {
    id: 's-cataract',
    title: 'Cataract Surgery',
    description: 'Advanced Micro-Incision Cataract Surgery (MICS) with premium foldable IOLs (Monofocal, Multifocal, and Toric) for rapid, painless vision recovery.',
    benefits: ['10-minute stitchless, injectionless procedure', 'Quick recovery within 24 hours', 'Advanced robotic laser cataract options'],
    icon: 'Eye'
  },
  {
    id: 's-lasik',
    title: 'LASIK Surgery',
    description: 'Get rid of glasses permanently with customized Bladeless Contoura Vision and Femto-LASIK procedures offering crystal clear natural vision.',
    benefits: ['Safe, customized blade-free laser', 'Immediate vision enhancement', 'Highly precise computer-controlled safety'],
    icon: 'Zap'
  },
  {
    id: 's-retina',
    title: 'Retina Care',
    description: 'Comprehensive diagnosis and treatment of Diabetic Retinopathy, Macular Degeneration, and Retinal Detachments using modern laser scanners and vitrectomy surgeries.',
    benefits: ['High-speed vitrectomy machines', 'Advanced OCT and FFA diagnostics', 'Intravitreal anti-VEGF injections'],
    icon: 'Activity'
  },
  {
    id: 's-cornea',
    title: 'Cornea Care',
    description: 'Full corneal services including Lamellar Keratoplasty (DALK, DSEK) and Keratoconus management via Collagen Cross-Linking (C3R).',
    benefits: ['State-of-the-art eye bank facilities', 'Painless sutureless transplants', 'Custom contact lens fitting for keratoconus'],
    icon: 'Shield'
  },
  {
    id: 's-glaucoma',
    title: 'Glaucoma Treatment',
    description: 'Early detection and progressive management of the "silent thief of sight" using computerized visual fields (Perimetry) and laser iridotomy.',
    benefits: ['Advanced intraocular pressure monitoring', 'Targeted laser treatment', 'Painless drainage device surgeries'],
    icon: 'Sparkles'
  },
  {
    id: 's-pediatric',
    title: 'Pediatric Ophthalmology',
    description: 'Specialized eye care for children, focusing on lazy eye (Amblyopia), squint correction, congenital cataracts, and refractive errors.',
    benefits: ['Child-friendly screening environment', 'Squint correction exercise therapy', 'Early pediatric vision assessment'],
    icon: 'Heart'
  },
  {
    id: 's-dryeye',
    title: 'Dry Eye Treatment',
    description: 'Advanced LipiFlow and intense pulsed light (IPL) therapies to address chronic dry eyes, restoring tear film quality and eye comfort.',
    benefits: ['Customized tear film diagnostics', 'Non-invasive lipid therapy', 'In-office therapeutic dry eye spa'],
    icon: 'Droplet'
  },
  {
    id: 's-optical',
    title: 'Optical Services',
    description: 'In-house optical shop providing digitized eye testing and a massive range of fashionable frames, single vision, bifocal, and progressive lenses.',
    benefits: ['Precision digital lens fitting', 'Over 1000+ designer brands', 'Anti-reflective and blue-cut safety lenses'],
    icon: 'Glasses'
  },
  {
    id: 's-contactlens',
    title: 'Contact Lens Services',
    description: 'Comprehensive evaluations and customized fits for daily, monthly, toric, multifocal, rigid gas permeable (RGP), and Ortho-K lenses.',
    benefits: ['Expert fit consultations', 'Teaching sessions for safe lens care', 'Specialized lens options for dry eyes'],
    icon: 'Disc'
  },
  {
    id: 's-trauma',
    title: 'Eye Trauma Care',
    description: '24/7 emergency eye trauma and micro-reconstructive surgery to treat ocular injuries, chemical burns, and foreign object removals.',
    benefits: ['Round-the-clock specialized surgeons', 'Dedicated emergency ocular operating theater', 'Advanced reconstruction of eye structures'],
    icon: 'ShieldAlert'
  }
];

export const OPTICAL_PRODUCTS: OpticalProduct[] = [
  {
    id: 'opt-1',
    name: 'Titan Light-Weight Titanium Frame',
    category: 'Frames',
    brand: 'Titan',
    price: 3499,
    stock: 25,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=300',
    description: 'Premium titanium body, corrosion-resistant, incredibly light, and highly durable.'
  },
  {
    id: 'opt-2',
    name: 'Ray-Ban Wayfarer Classic',
    category: 'Sunglasses',
    brand: 'Ray-Ban',
    price: 7999,
    stock: 14,
    image: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&q=80&w=300',
    description: 'Iconic classic sunglasses with polarized, UV-400 protective dark lenses.'
  },
  {
    id: 'opt-3',
    name: 'Acuvue Oasys Daily Contact Lenses (30 Pack)',
    category: 'Contact Lenses',
    brand: 'Johnson & Johnson',
    price: 2199,
    stock: 50,
    image: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&q=80&w=300',
    description: 'Hydraclear Plus technology daily disposable lenses for ultimate moisture and comfort.'
  },
  {
    id: 'opt-4',
    name: 'Bausch & Lomb BioTrue Solution (300ml)',
    category: 'Lens Solutions',
    brand: 'Bausch & Lomb',
    price: 499,
    stock: 80,
    image: 'https://images.unsplash.com/photo-1550572017-edd951b55104?auto=format&fit=crop&q=80&w=300',
    description: 'Inspired by the biology of your eyes. Keeps contacts moist for up to 20 hours.'
  },
  {
    id: 'opt-5',
    name: 'Ray-Ban Round Metal Accent',
    category: 'Frames',
    brand: 'Ray-Ban',
    price: 5200,
    stock: 10,
    image: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&q=80&w=300',
    description: 'Timeless round frames in sleek metallic colors, perfect for computer glasses.'
  },
  {
    id: 'opt-6',
    name: 'Oakley Radar EV Path Sports',
    category: 'Sunglasses',
    brand: 'Oakley',
    price: 11500,
    stock: 8,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=300',
    description: 'High performance shielding sports sunglasses with advanced Prizm contrast lenses.'
  }
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'blog-1',
    title: 'How to Prevent Digital Eye Strain (Computer Vision Syndrome)',
    category: 'Eye Care Tips',
    summary: 'With rising screen time, dry eyes and headaches are common. Learn simple rules like the 20-20-20 rule to keep your eyes refreshed.',
    content: 'Long hours of computer, mobile phone, or tablet use can cause dry eyes, blurred vision, headaches, and physical fatigue. This is known as Digital Eye Strain. \n\n### Top Tips to Protect Your Vision:\n1. **The 20-20-20 Rule**: Every 20 minutes, take a 20-second break and look at something 20 feet away.\n2. **Optimize Screen Ergonomics**: Keep screens about arm-length (25 inches) away and slightly below eye-level.\n3. **Blink More Often**: We blink 50% less while looking at screens, which leads to immediate dryness. Keep blinking intentionally!\n4. **Computer Glasses**: Consider wearing blue-cut filters or anti-reflective coatings.',
    author: 'Dr. Ananya Sen',
    date: 'June 18, 2026',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'blog-2',
    title: 'Understanding Cataracts: Causes, Symptoms, and Advanced Treatments',
    category: 'Awareness Programs',
    summary: 'Cataracts are the leading cause of preventable blindness. Here is how modern lens implants and robotic lasers restore 20/20 vision.',
    content: 'A cataract is the clouding of the eye’s natural lens, which lies behind the iris and pupil. It is mostly a natural part of aging, but can be managed safely.\n\n### Symptoms to Watch:\n- Cloudy, blurry, or dim vision.\n- Increasing difficulty with night vision.\n- Sensitivity to light and glare (seeing halos around headlights).\n- Seeing "faded" colors.\n\n### Treatment:\nThere are no eye drops or pills to reverse cataracts. Surgery is the only proven cure. Fortunately, modern Micro-Incision Cataract Surgery (MICS) takes under 10 minutes, is completely stitchless and painless, and allows patients to resume normal life within a single day.',
    author: 'Dr. Debasish Bhattacharya',
    date: 'June 10, 2026',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'blog-3',
    title: 'Disha Launching Free Rural Eye Care Camp in Sunderbans',
    category: 'Hospital News',
    summary: 'Continuing our motto of social eye care, Disha Eye Hospital is organizing a two-day comprehensive eye screening and free cataract surgical camp.',
    content: 'We are proud to announce our upcoming community initiative in the Sunderbans area. In collaboration with local community centers, Disha is deploying mobile diagnostic vans equipped with state-of-the-art vision screeners.\n\n### Details of the Camp:\n- **Date**: July 5-6, 2026\n- **Target Audience**: Low-income residents requiring refractive testing, glaucoma screens, and cataract evaluations.\n- **Sponsorship**: Patients diagnosed with mature cataracts will be transported to our Barrackpore base hospital for fully sponsored, free-of-cost stitchless surgeries including pre/post medication and protective eyewear.',
    author: 'Hospital PR Team',
    date: 'May 28, 2026',
    readTime: '3 min read',
    image: 'https://images.unsplash.com/photo-1516841273335-e39b37888115?auto=format&fit=crop&q=80&w=400'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Advanced Robotic Laser Cataract Suite',
    type: 'Photo',
    url: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=80&w=600',
    category: 'Infrastructure'
  },
  {
    id: 'gal-2',
    title: 'Disha Annual Awareness Walk on World Sight Day',
    type: 'Event',
    url: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=600',
    category: 'Events'
  },
  {
    id: 'gal-3',
    title: 'Interactive Consultation & Slit Lamp Examination',
    type: 'Photo',
    url: 'https://images.unsplash.com/photo-1579684389782-64d84b5e901a?auto=format&fit=crop&q=80&w=600',
    category: 'Photos'
  },
  {
    id: 'gal-4',
    title: 'Patient Testimonial Video: Restoring 20/20 Vision',
    type: 'Video',
    url: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&q=80&w=600',
    category: 'Videos'
  },
  {
    id: 'gal-5',
    title: 'Modern Optical Center Showcase',
    type: 'Photo',
    url: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&q=80&w=600',
    category: 'Infrastructure'
  }
];

export const JOB_OPENINGS: JobOpening[] = [
  {
    id: 'job-1',
    title: 'Consultant Vitreo-Retinal Surgeon',
    department: 'Retina Care Department',
    experienceRequired: '3-5 years post Fellowship',
    location: 'Barrackpore (HQ) / Siliguri',
    description: 'Looking for a highly skilled vitreo-retinal fellow capable of executing advanced vitrectomy surgeries, managing complex macular holes, retinal detachment, and administering intravitreal anti-VEGF therapies. Excellent academic/research records are preferred.',
    status: 'Open'
  },
  {
    id: 'job-2',
    title: 'Optometrist & Contact Lens Specialist',
    department: 'Optical Services',
    experienceRequired: '2+ years',
    location: 'Salt Lake, Kolkata',
    description: 'Responsibilities include comprehensive eye testing, subjective refraction, contact lens trials (soft, toric, RGP, orthokeratology), managing dry eye diagnostics, and counseling patients regarding specialized lens selection.',
    status: 'Open'
  },
  {
    id: 'job-3',
    title: 'Senior Resident - Pediatric Ophthalmology',
    department: 'Pediatric Care',
    experienceRequired: 'Freshers post fellowship can apply',
    location: 'Howrah',
    description: 'Manage specialized pediatric screening, squint correction diagnostics, vision therapy sessions, and collaborate on school screening camps in regional areas.',
    status: 'Open'
  }
];

export const INITIAL_CAMPS: HealthCamp[] = [
  {
    id: 'camp-1',
    title: 'Sunderbans Free Eye Screening Camp',
    location: 'Sunderbans Community Center, Gosaba',
    date: '2026-07-05',
    time: '09:00 - 16:00',
    description: 'A two-day comprehensive vision screening camp providing free spectacles, general consults, and fully-sponsored cataract surgery referrals.',
    status: 'Upcoming',
    participantsCount: 145
  },
  {
    id: 'camp-2',
    title: 'School Children Vision Screening Program',
    location: 'Barrackpore High School Ground',
    date: '2026-06-15',
    time: '10:00 - 15:00',
    description: 'An initiative aimed at detecting early refractive errors, amblyopia, and screen fatigue in students between ages 6 and 15.',
    status: 'Completed',
    participantsCount: 320
  }
];

export const TESTIMONIALS = [
  {
    name: 'Somnath Chatterjee',
    role: 'Retired School Principal, age 68',
    text: 'I got my advanced laser cataract surgery at Disha Barrackpore by Dr. Bhattacharya. The complete process was painless, took under 10 minutes, and I could read fine prints the next morning! Extremely grateful.',
    rating: 5,
    tag: 'Cataract Patient'
  },
  {
    name: 'Rupali Sen',
    role: 'Software Engineer, age 27',
    text: 'Wore heavy spectacles for 15 years. Decided to go for Contoura Vision LASIK at Disha Salt Lake. Now my vision is 20/12, which is even better than standard normal sight! Professional care and top technology.',
    rating: 5,
    tag: 'LASIK Patient'
  },
  {
    name: 'Pradip Mondal',
    role: 'Farmer, age 59',
    text: 'I was diagnosed with diabetic retinal bleeding. The vitrectomy treatment and laser therapy at Disha restored my dimming vision. Truly a blessing for rural people in West Bengal.',
    rating: 5,
    tag: 'Retina Patient'
  }
];

export const HEALTH_TIPS = [
  {
    title: 'Perform the 20-20-20 Rule Daily',
    text: 'Look away from your laptop screen every 20 minutes at an object 20 feet away for 20 seconds to completely relax your ciliary muscles.'
  },
  {
    title: 'Shield Eyes From UV Rays',
    text: 'Wear high-quality UV-blocking sunglasses even on cloudy days. UV exposure accelerates cataract formation and macular damage.'
  },
  {
    title: 'Avoid Eye Rubbing',
    text: 'Rubbing eyes forcefully can break tiny blood vessels and is a primary trigger for keratoconus, which weakens the cornea.'
  },
  {
    title: 'Prioritize Leafy Greens & Omega-3',
    text: 'Spinach, kale, and fish are rich in lutein and zeaxanthin, which are highly concentrated in your macula and prevent degeneration.'
  }
];

export const INSURANCE_PARTNERS = [
  { name: 'Star Health Insurance', logoText: 'Star Health' },
  { name: 'HDFC ERGO General', logoText: 'HDFC ERGO' },
  { name: 'ICICI Lombard', logoText: 'ICICI Lombard' },
  { name: 'Niva Bupa Health', logoText: 'Niva Bupa' },
  { name: 'National Insurance Company', logoText: 'National Ins.' },
  { name: 'Tata AIG General', logoText: 'Tata AIG' }
];
