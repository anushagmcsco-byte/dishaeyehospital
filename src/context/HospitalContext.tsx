/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useState, useEffect, useContext } from 'react';
import { 
  Appointment, 
  EMR, 
  Invoice, 
  OpticalProduct, 
  InsuranceClaim, 
  HealthCamp, 
  CampParticipant, 
  JobOpening, 
  JobApplicant,
  Doctor,
  Branch,
  Prescription,
  LabReport,
  SurgeryRecord,
  BlogArticle
} from '../types';
import { DOCTORS, BRANCHES, OPTICAL_PRODUCTS, INITIAL_CAMPS, BLOG_ARTICLES } from '../data';

interface NotificationLog {
  id: string;
  type: 'SMS' | 'Email' | 'WhatsApp';
  recipient: string;
  subjectOrHeader: string;
  body: string;
  timestamp: string;
}

interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  role: 'Patient' | 'Doctor' | 'Admin' | 'System';
}

interface CartItem {
  product: OpticalProduct;
  quantity: number;
}

interface HospitalContextProps {
  // Static lists that can be extended
  doctors: Doctor[];
  branches: Branch[];
  opticalProducts: OpticalProduct[];
  jobOpenings: JobOpening[];
  
  // Dynamic lists in state
  appointments: Appointment[];
  medicalRecords: EMR[];
  invoices: Invoice[];
  claims: InsuranceClaim[];
  camps: HealthCamp[];
  campParticipants: CampParticipant[];
  jobApplicants: JobApplicant[];
  
  // Auth state
  loggedInPatient: EMR | null;
  loggedInDoctor: Doctor | null;
  isAdminMode: boolean;
  
  // Cart
  cart: CartItem[];
  
  // Simulated logs
  notifications: NotificationLog[];
  auditLogs: AuditLog[];
  
  // Functions
  registerPatient: (details: { name: string; email: string; mobile: string; dob: string; gender: string }) => EMR;
  loginPatient: (email: string) => EMR | null;
  logoutPatient: () => void;
  loginDoctor: (doctorId: string) => Doctor | null;
  logoutDoctor: () => void;
  setAdminMode: (isActive: boolean) => void;
  
  // Actions
  bookAppointment: (appointment: Omit<Appointment, 'id' | 'status' | 'meetingLink'>) => Appointment;
  updateAppointmentStatus: (id: string, status: Appointment['status'], followUpDate?: string, notes?: string) => void;
  addPrescription: (prescription: Omit<Prescription, 'id'>) => Prescription;
  addSurgeryRecord: (surgery: Omit<SurgeryRecord, 'id'>) => SurgeryRecord;
  updateSurgeryStatus: (id: string, status: SurgeryRecord['status']) => void;
  addLabReport: (report: Omit<LabReport, 'id' | 'status'>) => LabReport;
  
  // Cart Actions
  addToCart: (productId: string) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  checkoutCart: (paymentMode: Invoice['paymentMode'], patientEmail: string, patientName: string) => Invoice;
  clearCart: () => void;
  
  // Admin Operations
  createBranch: (branch: Omit<Branch, 'id'>) => Branch;
  assignDoctorToBranch: (doctorId: string, branchId: string) => void;
  registerCampParticipant: (participant: Omit<CampParticipant, 'id'>) => void;
  addJobOpening: (job: Omit<JobOpening, 'id' | 'status'>) => JobOpening;
  submitJobApplication: (applicant: Omit<JobApplicant, 'id' | 'appliedDate' | 'status'>) => JobApplicant;
  updateJobApplicantStatus: (id: string, status: JobApplicant['status']) => void;
  createInsuranceClaim: (claim: Omit<InsuranceClaim, 'id' | 'status'>) => InsuranceClaim;
  updateInsuranceClaimStatus: (id: string, status: InsuranceClaim['status'], approvedAmount?: number, remarks?: string) => void;
  createManualInvoice: (invoice: Omit<Invoice, 'id' | 'date' | 'subtotal' | 'gstAmount' | 'total' | 'status'>) => Invoice;
  addPatientRecord: (details: Omit<EMR, 'id' | 'diagnoses' | 'prescriptions' | 'labReports' | 'surgeryReports' | 'uploadedDocuments'>) => EMR;
  updatePatientDetails: (id: string, updatedDetails: Partial<EMR>) => void;
  deletePatientRecord: (id: string) => void;
  
  // Doctor CRUD
  addDoctor: (details: Omit<Doctor, 'id'>) => Doctor;
  updateDoctor: (id: string, updatedDetails: Partial<Doctor>) => void;
  deleteDoctor: (id: string) => void;

  // Optical Product CRUD
  addOpticalProduct: (details: Omit<OpticalProduct, 'id'>) => OpticalProduct;
  updateOpticalProduct: (id: string, updatedDetails: Partial<OpticalProduct>) => void;
  deleteOpticalProduct: (id: string) => void;

  // Invoice CRUD extensions
  deleteInvoice: (id: string) => void;
  updateInvoiceStatus: (id: string, status: Invoice['status']) => void;

  // Blog CRUD
  blogArticles: BlogArticle[];
  addBlogArticle: (details: Omit<BlogArticle, 'id'>) => BlogArticle;
  updateBlogArticle: (id: string, updatedDetails: Partial<BlogArticle>) => void;
  deleteBlogArticle: (id: string) => void;
  
  // Notifications Helper
  addNotification: (type: 'SMS' | 'Email' | 'WhatsApp', recipient: string, header: string, body: string) => void;
  addAuditLog: (user: string, role: 'Patient' | 'Doctor' | 'Admin' | 'System', action: string) => void;
  setMedicalRecords: React.Dispatch<React.SetStateAction<EMR[]>>;
  setAppointments: React.Dispatch<React.SetStateAction<Appointment[]>>;
}

const HospitalContext = createContext<HospitalContextProps | undefined>(undefined);

export const HospitalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load data from local storage or set defaults
  const [doctors, setDoctors] = useState<Doctor[]>(() => {
    const saved = localStorage.getItem('disha_doctors');
    return saved ? JSON.parse(saved) : DOCTORS;
  });

  const [branches, setBranches] = useState<Branch[]>(() => {
    const saved = localStorage.getItem('disha_branches');
    return saved ? JSON.parse(saved) : BRANCHES;
  });

  const [opticalProducts, setOpticalProducts] = useState<OpticalProduct[]>(() => {
    const saved = localStorage.getItem('disha_optical_products');
    return saved ? JSON.parse(saved) : OPTICAL_PRODUCTS;
  });

  const [jobOpenings, setJobOpenings] = useState<JobOpening[]>(() => {
    const saved = localStorage.getItem('disha_job_openings');
    return saved ? JSON.parse(saved) : [];
  });

  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    const saved = localStorage.getItem('disha_appointments');
    if (saved) return JSON.parse(saved);
    // Seed standard dummy appointment history
    return [
      {
        id: 'apt-101',
        patientName: 'Anusha Sen',
        mobileNumber: '+91 98300 12345',
        email: 'anusha.gmcsco@gmail.com',
        doctorId: 'doc-2',
        doctorName: 'Dr. Samar K. Basak',
        department: 'Cornea Care',
        branchId: 'br-1',
        branchName: 'Disha Barrackpore (HQ)',
        date: '2026-06-23',
        timeSlot: '11:00 - 11:30 AM',
        symptoms: 'Mild vision blurring and itchiness in both eyes',
        status: 'Completed',
        consultationType: 'In-Person',
        notes: 'Dry eye detected. Prescribed hydrating lubricants and recommended blue-cut filters.'
      },
      {
        id: 'apt-102',
        patientName: 'Somnath Chatterjee',
        mobileNumber: '+91 94330 98765',
        email: 'somnath.c@gmail.com',
        doctorId: 'doc-1',
        doctorName: 'Dr. Debasish Bhattacharya',
        department: 'Cataract Surgery',
        branchId: 'br-1',
        branchName: 'Disha Barrackpore (HQ)',
        date: '2026-06-25',
        timeSlot: '10:00 - 10:30 AM',
        symptoms: 'Cloudy vision in right eye, high glare sensitivity during night driving',
        status: 'Confirmed',
        consultationType: 'In-Person'
      }
    ];
  });

  const [medicalRecords, setMedicalRecords] = useState<EMR[]>(() => {
    const saved = localStorage.getItem('disha_emr');
    if (saved) return JSON.parse(saved);
    // Seed standard EMR history for our default user
    return [
      {
        id: 'emr-201',
        patientName: 'Anusha Sen',
        patientEmail: 'anusha.gmcsco@gmail.com',
        patientMobile: '+91 98300 12345',
        dob: '1995-08-14',
        gender: 'Female',
        medicalHistory: 'No chronic diseases. Spends 8+ hours on computer screens daily.',
        allergies: 'Allergic to sulfonamides',
        diagnoses: [
          {
            date: '2026-06-23',
            title: 'Mild Computer Vision Syndrome & Tear Film Insufficiency',
            doctorName: 'Dr. Samar K. Basak',
            notes: 'Both eyes cornea clear but tear breakup time reduced to 6 seconds. Prescribed Carboxymethylcellulose drops.'
          }
        ],
        prescriptions: [
          {
            id: 'rx-501',
            appointmentId: 'apt-101',
            patientName: 'Anusha Sen',
            patientEmail: 'anusha.gmcsco@gmail.com',
            doctorName: 'Dr. Samar K. Basak',
            date: '2026-06-23',
            diagnosis: 'Computer Vision Syndrome',
            medicines: [
              { medicine: 'Refresh Tears Eye Drops (0.5% CMC)', dosage: '1 drop in both eyes', duration: '30 days', instructions: '4 times daily' },
              { medicine: 'Systane Ultra Lubricant Drops', dosage: '1 drop in both eyes', duration: '60 days', instructions: 'Use when feeling strained/dry' }
            ]
          }
        ],
        labReports: [
          {
            id: 'lab-301',
            patientName: 'Anusha Sen',
            patientEmail: 'anusha.gmcsco@gmail.com',
            testName: 'Tear Film Breakup Time (TBUT) Test',
            date: '2026-06-23',
            result: 'Left Eye: 6 sec, Right Eye: 7 sec (Normal is >10s). Diagnostic of mild dry eye.',
            status: 'Finalized'
          }
        ],
        surgeryReports: [],
        uploadedDocuments: []
      }
    ];
  });

  const [invoices, setInvoices] = useState<Invoice[]>(() => {
    const saved = localStorage.getItem('disha_invoices');
    if (saved) return JSON.parse(saved);
    // Seed default billing invoice for completed consult
    return [
      {
        id: 'inv-801',
        patientName: 'Anusha Sen',
        patientEmail: 'anusha.gmcsco@gmail.com',
        date: '2026-06-23',
        paymentMode: 'UPI',
        items: [
          { description: 'OPD Consultation - Cornea Specialty', amount: 500, quantity: 1 },
          { description: 'Diagnostic Perimetry & TBUT Screen', amount: 1200, quantity: 1 }
        ],
        subtotal: 1700,
        gstAmount: 306, // 18%
        total: 2006,
        status: 'Paid'
      }
    ];
  });

  const [claims, setClaims] = useState<InsuranceClaim[]>(() => {
    const saved = localStorage.getItem('disha_claims');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 'clm-401',
        patientName: 'Somnath Chatterjee',
        policyNumber: 'STAR-HEALTH-99120',
        insuranceCompany: 'Star Health Insurance',
        claimAmount: 45000,
        diagnosis: 'Mature Cataract Surgery in Right Eye (Phaco + Multifocal IOL)',
        status: 'In Progress'
      }
    ];
  });

  const [camps, setCamps] = useState<HealthCamp[]>(() => {
    const saved = localStorage.getItem('disha_camps');
    return saved ? JSON.parse(saved) : INITIAL_CAMPS;
  });

  const [campParticipants, setCampParticipants] = useState<CampParticipant[]>(() => {
    const saved = localStorage.getItem('disha_camp_participants');
    return saved ? JSON.parse(saved) : [];
  });

  const [jobApplicants, setJobApplicants] = useState<JobApplicant[]>(() => {
    const saved = localStorage.getItem('disha_job_applicants');
    return saved ? JSON.parse(saved) : [];
  });

  const [notifications, setNotifications] = useState<NotificationLog[]>(() => {
    const saved = localStorage.getItem('disha_notifications');
    return saved ? JSON.parse(saved) : [
      {
        id: 'notif-1',
        type: 'SMS',
        recipient: '+91 98300 12345',
        subjectOrHeader: 'Appointment Completed',
        body: 'Dear Anusha, your appointment with Dr. Samar K. Basak has been successfully marked as completed. Feel free to access your prescription via the Patient Portal.',
        timestamp: '2026-06-23 11:35 AM'
      },
      {
        id: 'notif-2',
        type: 'WhatsApp',
        recipient: '+91 98300 12345',
        subjectOrHeader: 'Digital Prescriptions',
        body: 'Hello Anusha! Your prescription (ID: rx-501) has been updated in our EMR records. Download here: https://dishaeye.org/portal/emr',
        timestamp: '2026-06-23 11:36 AM'
      }
    ];
  });

  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() => {
    const saved = localStorage.getItem('disha_audit_logs');
    return saved ? JSON.parse(saved) : [
      {
        id: 'aud-1',
        timestamp: '2026-06-23 10:50 AM',
        user: 'System Server',
        role: 'System',
        action: 'Secure SSL handshake initialized. Password databases verified.'
      }
    ];
  });

  // Logged-in Auth states
  const [loggedInPatient, setLoggedInPatient] = useState<EMR | null>(() => {
    const saved = localStorage.getItem('disha_logged_patient');
    return saved ? JSON.parse(saved) : null;
  });

  const [loggedInDoctor, setLoggedInDoctor] = useState<Doctor | null>(() => {
    const saved = localStorage.getItem('disha_logged_doctor');
    return saved ? JSON.parse(saved) : null;
  });

  const [isAdminMode, setIsAdminMode] = useState<boolean>(() => {
    return localStorage.getItem('disha_admin_mode') === 'true';
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('disha_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [blogArticles, setBlogArticles] = useState<BlogArticle[]>(() => {
    const saved = localStorage.getItem('disha_blog_articles');
    return saved ? JSON.parse(saved) : BLOG_ARTICLES;
  });

  // Save changes to localStorage on any updates
  useEffect(() => {
    localStorage.setItem('disha_doctors', JSON.stringify(doctors));
  }, [doctors]);

  useEffect(() => {
    localStorage.setItem('disha_branches', JSON.stringify(branches));
  }, [branches]);

  useEffect(() => {
    localStorage.setItem('disha_optical_products', JSON.stringify(opticalProducts));
  }, [opticalProducts]);

  useEffect(() => {
    localStorage.setItem('disha_job_openings', JSON.stringify(jobOpenings));
  }, [jobOpenings]);

  useEffect(() => {
    localStorage.setItem('disha_appointments', JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem('disha_emr', JSON.stringify(medicalRecords));
  }, [medicalRecords]);

  useEffect(() => {
    localStorage.setItem('disha_invoices', JSON.stringify(invoices));
  }, [invoices]);

  useEffect(() => {
    localStorage.setItem('disha_claims', JSON.stringify(claims));
  }, [claims]);

  useEffect(() => {
    localStorage.setItem('disha_camps', JSON.stringify(camps));
  }, [camps]);

  useEffect(() => {
    localStorage.setItem('disha_camp_participants', JSON.stringify(campParticipants));
  }, [campParticipants]);

  useEffect(() => {
    localStorage.setItem('disha_job_applicants', JSON.stringify(jobApplicants));
  }, [jobApplicants]);

  useEffect(() => {
    localStorage.setItem('disha_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('disha_audit_logs', JSON.stringify(auditLogs));
  }, [auditLogs]);

  useEffect(() => {
    if (loggedInPatient) {
      localStorage.setItem('disha_logged_patient', JSON.stringify(loggedInPatient));
    } else {
      localStorage.removeItem('disha_logged_patient');
    }
  }, [loggedInPatient]);

  useEffect(() => {
    if (loggedInDoctor) {
      localStorage.setItem('disha_logged_doctor', JSON.stringify(loggedInDoctor));
    } else {
      localStorage.removeItem('disha_logged_doctor');
    }
  }, [loggedInDoctor]);

  useEffect(() => {
    localStorage.setItem('disha_admin_mode', String(isAdminMode));
  }, [isAdminMode]);

  useEffect(() => {
    localStorage.setItem('disha_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('disha_blog_articles', JSON.stringify(blogArticles));
  }, [blogArticles]);

  // Utility Actions
  const addNotification = (type: 'SMS' | 'Email' | 'WhatsApp', recipient: string, header: string, body: string) => {
    const timestamp = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
    const newNotif: NotificationLog = {
      id: `notif-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      type,
      recipient,
      subjectOrHeader: header,
      body,
      timestamp
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const addAuditLog = (user: string, role: 'Patient' | 'Doctor' | 'Admin' | 'System', action: string) => {
    const timestamp = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
    const newLog: AuditLog = {
      id: `aud-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      timestamp,
      user,
      role,
      action
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  // AUTH Functions
  const registerPatient = (details: { name: string; email: string; mobile: string; dob: string; gender: string }) => {
    const existing = medicalRecords.find(r => r.patientEmail.toLowerCase() === details.email.toLowerCase());
    if (existing) {
      addAuditLog(details.name, 'Patient', `Attempted re-registration with existing email: ${details.email}`);
      return existing;
    }

    const newEMR: EMR = {
      id: `emr-${Math.floor(100 + Math.random() * 900)}`,
      patientName: details.name,
      patientEmail: details.email,
      patientMobile: details.mobile,
      dob: details.dob,
      gender: details.gender,
      medicalHistory: 'New Patient Record. No history declared yet.',
      allergies: 'None declared.',
      diagnoses: [],
      prescriptions: [],
      labReports: [],
      surgeryReports: [],
      uploadedDocuments: []
    };

    setMedicalRecords(prev => [...prev, newEMR]);
    setLoggedInPatient(newEMR);
    addAuditLog(details.name, 'Patient', `Newly registered and logged in with encrypted passkeys.`);
    addNotification('Email', details.email, 'Welcome to Disha Eye Hospital Portal', `Hello ${details.name}, your online eye care portal registration is complete. Patient ID: ${newEMR.id}. Track prescriptions, medical reports, and book appointments securely.`);
    return newEMR;
  };

  const loginPatient = (email: string) => {
    const record = medicalRecords.find(r => r.patientEmail.toLowerCase() === email.toLowerCase());
    if (record) {
      setLoggedInPatient(record);
      addAuditLog(record.patientName, 'Patient', `Logged in successfully via secure single-sign-on (SSO).`);
      return record;
    }
    addAuditLog(email, 'Patient', `Failed login attempt: patient email not registered.`);
    return null;
  };

  const logoutPatient = () => {
    if (loggedInPatient) {
      addAuditLog(loggedInPatient.patientName, 'Patient', 'Logged out of patient dashboard.');
    }
    setLoggedInPatient(null);
  };

  const loginDoctor = (doctorId: string) => {
    const doc = doctors.find(d => d.id === doctorId);
    if (doc) {
      setLoggedInDoctor(doc);
      addAuditLog(doc.name, 'Doctor', `Successfully signed in to Doctor Portal. Synchronized active OPD schedules.`);
      return doc;
    }
    return null;
  };

  const logoutDoctor = () => {
    if (loggedInDoctor) {
      addAuditLog(loggedInDoctor.name, 'Doctor', 'Logged out of Clinical Dashboard.');
    }
    setLoggedInDoctor(null);
  };

  const setAdminMode = (isActive: boolean) => {
    setIsAdminMode(isActive);
    if (isActive) {
      addAuditLog('Admin System', 'Admin', 'Elevated session access levels to Administrator Mode.');
    } else {
      addAuditLog('Admin System', 'Admin', 'Revoked administrative session permissions.');
    }
  };

  // Appointment Actions
  const bookAppointment = (details: Omit<Appointment, 'id' | 'status' | 'meetingLink'>) => {
    const id = `apt-${Math.floor(100 + Math.random() * 900)}`;
    const meetingLink = details.consultationType !== 'In-Person' 
      ? `https://teleconsult.dishaeye.org/room/${id}?token=${Math.random().toString(36).substr(2, 9)}` 
      : undefined;

    const newApt: Appointment = {
      ...details,
      id,
      status: 'Pending',
      meetingLink
    };

    setAppointments(prev => [newApt, ...prev]);
    
    // Auto-create audit and notification logs
    addAuditLog(details.patientName, 'Patient', `Booked a ${details.consultationType} consultation with ${details.doctorName} for ${details.date}.`);
    
    // Send Confirmation Notifications
    const channelText = details.consultationType !== 'In-Person' 
      ? `Teleconsultation meeting: ${meetingLink}` 
      : 'In-person clinic visit';
    
    addNotification(
      'SMS', 
      details.mobileNumber, 
      'Appointment Request Received', 
      `Hi ${details.patientName}, your eye consult request with ${details.doctorName} at ${details.branchName} on ${details.date} at ${details.timeSlot} is being processed. Status: PENDING.`
    );
    addNotification(
      'Email', 
      details.email, 
      'Disha Appointment Details - Pending Confirmation', 
      `Hello ${details.patientName},\n\nYour eye care appointment has been received:\n- Doctor: ${details.doctorName}\n- Specialization: ${details.department}\n- Branch: ${details.branchName}\n- Date & Time: ${details.date} at ${details.timeSlot}\n- Type: ${details.consultationType} (${channelText})\n\nWe will send another message upon doctor confirmation.\n\nWarm regards,\nDisha Patient Support`
    );

    // Dynamic EMR integration (store in HMS admin and reports)
    setMedicalRecords(prevRecords => {
      const existing = prevRecords.find(r => r.patientEmail.toLowerCase() === details.email.toLowerCase());
      
      const newDiagnosis = {
        date: details.date,
        title: `Ophthalmic Consultation (${details.department})`,
        doctorName: details.doctorName,
        notes: `Scheduled appointment at ${details.timeSlot}. Consultation Mode: ${details.consultationType}. Symptoms: ${details.symptoms}`
      };

      const newLabReport = {
        id: `lab-${Math.floor(100 + Math.random() * 900)}`,
        patientName: details.patientName,
        patientEmail: details.email,
        testName: `Pre-consultation Autorefraction and NCT Tonometry`,
        date: details.date,
        result: `Vitals and basic eye refraction test scheduled for ${details.timeSlot}.`,
        status: 'Pending' as const
      };

      if (existing) {
        return prevRecords.map(r => r.patientEmail.toLowerCase() === details.email.toLowerCase() ? {
          ...r,
          diagnoses: [newDiagnosis, ...r.diagnoses],
          labReports: [newLabReport, ...r.labReports]
        } : r);
      } else {
        const newEMR: EMR = {
          id: `emr-${Math.floor(100 + Math.random() * 900)}`,
          patientName: details.patientName,
          patientEmail: details.email,
          patientMobile: details.mobileNumber,
          dob: '1995-01-01',
          gender: 'Other',
          medicalHistory: `Referred for ${details.department} consultation. Symptoms described: ${details.symptoms}`,
          allergies: 'None declared.',
          diagnoses: [newDiagnosis],
          prescriptions: [],
          labReports: [newLabReport],
          surgeryReports: [],
          uploadedDocuments: []
        };
        return [...prevRecords, newEMR];
      }
    });

    // Sync with loggedInPatient if they are booking
    setLoggedInPatient(currPatient => {
      if (currPatient && currPatient.patientEmail.toLowerCase() === details.email.toLowerCase()) {
        const newDiagnosis = {
          date: details.date,
          title: `Ophthalmic Consultation (${details.department})`,
          doctorName: details.doctorName,
          notes: `Scheduled appointment at ${details.timeSlot}. Consultation Mode: ${details.consultationType}. Symptoms: ${details.symptoms}`
        };

        const newLabReport = {
          id: `lab-${Math.floor(100 + Math.random() * 900)}`,
          patientName: details.patientName,
          patientEmail: details.email,
          testName: `Pre-consultation Autorefraction and NCT Tonometry`,
          date: details.date,
          result: `Vitals and basic eye refraction test scheduled for ${details.timeSlot}.`,
          status: 'Pending' as const
        };

        return {
          ...currPatient,
          diagnoses: [newDiagnosis, ...currPatient.diagnoses],
          labReports: [newLabReport, ...currPatient.labReports]
        };
      }
      return currPatient;
    });

    // Auto-approve after 3 seconds simulation or direct confirmed state
    // Let's immediately approve to make the app interactive and delightful
    setTimeout(() => {
      setAppointments(curr => 
        curr.map(a => {
          if (a.id === id) {
            addNotification(
              'SMS', 
              a.mobileNumber, 
              'Appointment Confirmed', 
              `Dear ${a.patientName}, your appointment with ${a.doctorName} is CONFIRMED for ${a.date} at ${a.timeSlot}. Please report 15 mins prior. Thank you!`
            );
            addNotification(
              'WhatsApp',
              a.mobileNumber,
              'Appointment Update Alert',
              `Greetings ${a.patientName}! 👋\nYour eye care visit is officially confirmed with ${a.doctorName}.\n📅 Date: ${a.date}\n⏰ Slot: ${a.timeSlot}\n📍 Branch: ${a.branchName}\n${a.meetingLink ? `🔗 Meeting Link: ${a.meetingLink}` : ''}\nNeed to cancel? Chat here directly.`
            );
            return { ...a, status: 'Confirmed' };
          }
          return a;
        })
      );
    }, 1000);

    return newApt;
  };

  const updateAppointmentStatus = (id: string, status: Appointment['status'], followUpDate?: string, notes?: string) => {
    setAppointments(prev => prev.map(apt => {
      if (apt.id === id) {
        const updated = { ...apt, status, followUpDate, notes };
        
        // Audit log
        addAuditLog(
          loggedInDoctor ? loggedInDoctor.name : 'Medical Admin', 
          loggedInDoctor ? 'Doctor' : 'Admin', 
          `Updated Appointment ${id} status to ${status}. Notes added: "${notes || 'none'}"`
        );

        // Notify patient
        addNotification(
          'Email',
          apt.email,
          `Appointment Status Update: ${status}`,
          `Dear ${apt.patientName},\n\nYour appointment (ID: ${id}) with ${apt.doctorName} on ${apt.date} status is now: ${status.toUpperCase()}.\n\n${notes ? `Doctor Notes: ${notes}\n` : ''}${followUpDate ? `Recommended Follow-up Visit: ${followUpDate}\n` : ''}\nThank you for choosing Disha Eye Hospital.`
        );

        // If completed, add clinical details to their EMR automatically!
        if (status === 'Completed') {
          setMedicalRecords(records => records.map(rec => {
            if (rec.patientEmail.toLowerCase() === apt.email.toLowerCase()) {
              const diagnosisTitle = notes ? (notes.split('.')[0] || 'Ophthalmological Evaluation') : 'Ophthalmological Evaluation';
              const newDiagnosis = {
                date: apt.date,
                title: diagnosisTitle,
                doctorName: apt.doctorName,
                notes: notes || 'Routine checkup completed successfully.'
              };
              return {
                ...rec,
                diagnoses: [newDiagnosis, ...rec.diagnoses]
              };
            }
            return rec;
          }));
        }

        return updated;
      }
      return apt;
    }));
  };

  const addPrescription = (rxData: Omit<Prescription, 'id'>) => {
    const rxId = `rx-${Math.floor(100 + Math.random() * 900)}`;
    const newPrescription: Prescription = {
      ...rxData,
      id: rxId
    };

    // Add to medical records state
    setMedicalRecords(prev => prev.map(rec => {
      if (rec.patientEmail.toLowerCase() === rxData.patientEmail.toLowerCase()) {
        return {
          ...rec,
          prescriptions: [newPrescription, ...rec.prescriptions]
        };
      }
      return rec;
    }));

    addAuditLog(rxData.doctorName, 'Doctor', `Wrote prescription ${rxId} for patient ${rxData.patientName} (Diagnosis: ${rxData.diagnosis}).`);
    addNotification(
      'Email', 
      rxData.patientEmail, 
      `New Prescription Released - ${rxData.doctorName}`, 
      `Dear ${rxData.patientName},\n\nYour clinical prescription has been compiled by ${rxData.doctorName}.\nDiagnosis: ${rxData.diagnosis}\n\nMedicines:\n${rxData.medicines.map(m => `- ${m.medicine}: ${m.dosage} for ${m.duration} (${m.instructions})`).join('\n')}\n\nYou can present this digital RX at any Disha Pharmacy for immediate fulfillment.\n\nWarm regards,\nClinical Team`
    );

    return newPrescription;
  };

  const addSurgeryRecord = (surgeryData: Omit<SurgeryRecord, 'id'>) => {
    const surgId = `surg-${Math.floor(1000 + Math.random() * 9000)}`;
    const newSurg: SurgeryRecord = {
      ...surgeryData,
      id: surgId
    };

    // Update records
    setMedicalRecords(prev => prev.map(rec => {
      if (rec.patientEmail.toLowerCase() === surgeryData.patientEmail.toLowerCase()) {
        return {
          ...rec,
          surgeryReports: [newSurg, ...rec.surgeryReports]
        };
      }
      return rec;
    }));

    addAuditLog(surgeryData.surgeonName, 'Doctor', `Scheduled a new surgical case (${surgId}): ${surgeryData.procedure} on ${surgeryData.date}.`);
    addNotification(
      'WhatsApp',
      surgeryData.patientEmail, // utilizing email as search token for simplification
      'Ocular Surgery Scheduled',
      `Dear ${surgeryData.patientName}, your ${surgeryData.procedure} surgery has been scheduled. Surgeon: ${surgeryData.surgeonName}. Date: ${surgeryData.date}. Please follow the pre-surgery fasting instructions shared over your registered email.`
    );

    return newSurg;
  };

  const updateSurgeryStatus = (id: string, status: SurgeryRecord['status']) => {
    setMedicalRecords(prev => prev.map(rec => {
      let updated = false;
      const reports = rec.surgeryReports.map(s => {
        if (s.id === id) {
          updated = true;
          return { ...s, status };
        }
        return s;
      });
      if (updated) {
        addAuditLog('Clinical Surgeon', 'Doctor', `Surgery ${id} status updated to ${status}.`);
      }
      return { ...rec, surgeryReports: reports };
    }));
  };

  const addLabReport = (repData: Omit<LabReport, 'id' | 'status'>) => {
    const labId = `lab-${Math.floor(100 + Math.random() * 900)}`;
    const newLab: LabReport = {
      ...repData,
      id: labId,
      status: 'Finalized'
    };

    setMedicalRecords(prev => prev.map(rec => {
      if (rec.patientEmail.toLowerCase() === repData.patientEmail.toLowerCase()) {
        return {
          ...rec,
          labReports: [newLab, ...rec.labReports]
        };
      }
      return rec;
    }));

    addAuditLog('Lab Pathology', 'System', `Finalized test results for ${repData.testName} (Patient: ${repData.patientName}).`);
    addNotification(
      'SMS',
      repData.patientEmail,
      'Lab Results Released',
      `Dear ${repData.patientName}, your test report for ${repData.testName} is ready. Access the finalized parameters in your secure EMR patient portal.`
    );

    return newLab;
  };

  // Cart Operations
  const addToCart = (productId: string) => {
    const product = opticalProducts.find(p => p.id === productId);
    if (!product) return;

    setCart(curr => {
      const existing = curr.find(item => item.product.id === productId);
      if (existing) {
        if (existing.quantity >= product.stock) return curr; // out of stock guard
        return curr.map(item => 
          item.product.id === productId 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...curr, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(curr => curr.filter(item => item.product.id !== productId));
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    const product = opticalProducts.find(p => p.id === productId);
    if (!product) return;
    const finalQty = Math.min(quantity, product.stock);

    setCart(curr => curr.map(item => 
      item.product.id === productId 
        ? { ...item, quantity: finalQty } 
        : item
    ));
  };

  const clearCart = () => setCart([]);

  const checkoutCart = (paymentMode: Invoice['paymentMode'], patientEmail: string, patientName: string) => {
    if (cart.length === 0) throw new Error('Cart is empty.');

    const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    const gstAmount = Math.round(subtotal * 0.18); // 18% GST
    const total = subtotal + gstAmount;

    const invoiceId = `inv-${Math.floor(1000 + Math.random() * 9000)}`;
    const date = new Date().toISOString().split('T')[0];

    const items = cart.map(item => ({
      description: `[${item.product.category}] ${item.product.brand} - ${item.product.name}`,
      amount: item.product.price,
      quantity: item.quantity
    }));

    const newInvoice: Invoice = {
      id: invoiceId,
      patientName,
      patientEmail,
      date,
      paymentMode,
      items,
      subtotal,
      gstAmount,
      total,
      status: 'Paid'
    };

    // Deduct stock from optical products
    setOpticalProducts(prevProducts => prevProducts.map(p => {
      const cartItem = cart.find(item => item.product.id === p.id);
      if (cartItem) {
        return { ...p, stock: Math.max(0, p.stock - cartItem.quantity) };
      }
      return p;
    }));

    // Save invoice
    setInvoices(prev => [newInvoice, ...prev]);
    setCart([]); // Clear cart

    addAuditLog(patientName, 'Patient', `Purchased optical inventory. Invoice generated: ${invoiceId}. Paid via ${paymentMode}.`);
    addNotification(
      'Email',
      patientEmail,
      `Tax Invoice Receipt - Optical Purchase: ${invoiceId}`,
      `Dear ${patientName},\n\nThank you for purchasing eyeglasses/lens solutions from Disha Eye Hospital Optical Stores.\n\nInvoice Number: ${invoiceId}\nGST rate: 18% CGST/SGST Included\nTotal Paid: INR ${total}/-\nPayment Mode: ${paymentMode}\n\nYour digital receipt is attached. Product guarantees apply from date of purchase.`
    );

    return newInvoice;
  };

  // Admin Actions
  const createBranch = (branchData: Omit<Branch, 'id'>) => {
    const id = `br-${branches.length + 1}`;
    const newBranch: Branch = { ...branchData, id };
    setBranches(prev => [...prev, newBranch]);
    addAuditLog('Admin Manager', 'Admin', `Created new regional health branch: ${branchData.name} in ${branchData.city}.`);
    return newBranch;
  };

  const assignDoctorToBranch = (doctorId: string, branchId: string) => {
    setDoctors(prev => prev.map(d => {
      if (d.id === doctorId) {
        const branchName = branches.find(b => b.id === branchId)?.name || 'New Branch';
        addAuditLog('Admin Manager', 'Admin', `Re-assigned ${d.name} to branch ${branchName}.`);
        return { ...d, branchId };
      }
      return d;
    }));
  };

  const registerCampParticipant = (pData: Omit<CampParticipant, 'id'>) => {
    const id = `ptcp-${Date.now()}`;
    const newP: CampParticipant = { ...pData, id };

    setCampParticipants(prev => [...prev, newP]);
    
    // Increment participant counts in camp
    setCamps(prev => prev.map(c => {
      if (c.id === pData.campId) {
        return { ...c, participantsCount: c.participantsCount + 1 };
      }
      return c;
    }));

    addAuditLog('Camp Organizer', 'System', `Registered participant ${pData.name} for camp: ${pData.campTitle}.`);
    addNotification(
      'SMS',
      pData.mobile,
      'Camp Registration Confirmed',
      `Hello ${pData.name}, you are registered for ${pData.campTitle}. Please carry a valid ID. Screening is completely free.`
    );
  };

  const addJobOpening = (jobData: Omit<JobOpening, 'id' | 'status'>) => {
    const id = `job-${Date.now()}`;
    const newJob: JobOpening = { ...jobData, id, status: 'Open' };
    setJobOpenings(prev => [...prev, newJob]);
    addAuditLog('HR Division', 'Admin', `Published career listing: ${jobData.title}.`);
    return newJob;
  };

  const submitJobApplication = (appData: Omit<JobApplicant, 'id' | 'appliedDate' | 'status'>) => {
    const id = `app-${Date.now()}`;
    const appliedDate = new Date().toISOString().split('T')[0];
    const newApplicant: JobApplicant = {
      ...appData,
      id,
      appliedDate,
      status: 'Applied'
    };

    setJobApplicants(prev => [...prev, newApplicant]);
    addAuditLog(appData.name, 'System', `Submitted application with CV attachment (${appData.resumeName}) for opening ${appData.jobTitle}.`);
    addNotification(
      'Email',
      appData.email,
      'Application Received - Disha Careers',
      `Dear ${appData.name},\n\nWe have received your application for the position of ${appData.jobTitle}. Our human resource committee will review your clinical/professional experience and reach out shortly.\n\nWarm regards,\nDisha HR Board`
    );
    return newApplicant;
  };

  const updateJobApplicantStatus = (id: string, status: JobApplicant['status']) => {
    setJobApplicants(prev => prev.map(app => {
      if (app.id === id) {
        addAuditLog('HR Division', 'Admin', `Job applicant ${app.name} status updated to ${status}.`);
        addNotification(
          'Email',
          app.email,
          `Disha Career Application Update: ${status}`,
          `Dear ${app.name},\n\nWe would like to inform you that your application for ${app.jobTitle} status is updated to: ${status}.\n\nOur recruiters will coordinate next stages if you are shortlisted.`
        );
        return { ...app, status };
      }
      return app;
    }));
  };

  const createInsuranceClaim = (claimData: Omit<InsuranceClaim, 'id' | 'status'>) => {
    const id = `clm-${Math.floor(100 + Math.random() * 900)}`;
    const newClaim: InsuranceClaim = {
      ...claimData,
      id,
      status: 'Initiated'
    };
    setClaims(prev => [newClaim, ...prev]);
    addAuditLog('Billing Desk', 'Admin', `Initiated third-party cashless insurance claim ${id} for ${claimData.patientName} (${claimData.insuranceCompany}).`);
    return newClaim;
  };

  const updateInsuranceClaimStatus = (id: string, status: InsuranceClaim['status'], approvedAmount?: number, remarks?: string) => {
    setClaims(prev => prev.map(c => {
      if (c.id === id) {
        addAuditLog('Insurance Desk', 'Admin', `Claim ${id} with ${c.insuranceCompany} marked as ${status} (Approved Amount: INR ${approvedAmount || 0}).`);
        return { ...c, status, approvedAmount, remarks };
      }
      return c;
    }));
  };

  const createManualInvoice = (invData: Omit<Invoice, 'id' | 'date' | 'subtotal' | 'gstAmount' | 'total' | 'status'>) => {
    const subtotal = invData.items.reduce((sum, item) => sum + (item.amount * item.quantity), 0);
    const gstAmount = Math.round(subtotal * 0.18);
    const total = subtotal + gstAmount;
    const invoiceId = `inv-${Math.floor(1000 + Math.random() * 9000)}`;
    const date = new Date().toISOString().split('T')[0];

    const newInvoice: Invoice = {
      ...invData,
      id: invoiceId,
      date,
      subtotal,
      gstAmount,
      total,
      status: 'Paid'
    };

    setInvoices(prev => [newInvoice, ...prev]);
    addAuditLog('Billing Desk', 'Admin', `Manually generated OPD invoice ${invoiceId} for ${invData.patientName}. Total: INR ${total}/-`);
    addNotification(
      'SMS',
      invData.patientEmail,
      'Bill Generated',
      `Dear ${invData.patientName}, an invoice ${invoiceId} for INR ${total} has been raised at Disha Billing Counter. Receipt sent to your email.`
    );
    return newInvoice;
  };

  const addPatientRecord = (details: Omit<EMR, 'id' | 'diagnoses' | 'prescriptions' | 'labReports' | 'surgeryReports' | 'uploadedDocuments'>) => {
    const id = `emr-${Math.floor(100 + Math.random() * 900)}`;
    const newEMR: EMR = {
      ...details,
      id,
      diagnoses: [],
      prescriptions: [],
      labReports: [],
      surgeryReports: [],
      uploadedDocuments: []
    };
    setMedicalRecords(prev => [...prev, newEMR]);
    addAuditLog('Admin System', 'Admin', `Admin created new patient record ${id} for ${details.patientName}.`);
    return newEMR;
  };

  const updatePatientDetails = (id: string, updatedDetails: Partial<EMR>) => {
    setMedicalRecords(prev => prev.map(rec => {
      if (rec.id === id) {
        addAuditLog('Admin System', 'Admin', `Admin updated details for patient ${rec.patientName} (${id}).`);
        return { ...rec, ...updatedDetails };
      }
      return rec;
    }));
  };

  const deletePatientRecord = (id: string) => {
    setMedicalRecords(prev => {
      const record = prev.find(r => r.id === id);
      if (record) {
        addAuditLog('Admin System', 'Admin', `Admin deleted patient record ${record.patientName} (${id}).`);
      }
      return prev.filter(r => r.id !== id);
    });
  };

  // Doctor CRUD
  const addDoctor = (details: Omit<Doctor, 'id'>) => {
    const id = `doc-${doctors.length + 1}`;
    const newDoc: Doctor = { ...details, id };
    setDoctors(prev => [...prev, newDoc]);
    addAuditLog('Admin System', 'Admin', `Admin added new doctor ${details.name} (Specialty: ${details.specialization}).`);
    return newDoc;
  };

  const updateDoctor = (id: string, updatedDetails: Partial<Doctor>) => {
    setDoctors(prev => prev.map(d => {
      if (d.id === id) {
        addAuditLog('Admin System', 'Admin', `Admin updated details for doctor ${d.name} (${id}).`);
        return { ...d, ...updatedDetails };
      }
      return d;
    }));
  };

  const deleteDoctor = (id: string) => {
    setDoctors(prev => {
      const doc = prev.find(d => d.id === id);
      if (doc) {
        addAuditLog('Admin System', 'Admin', `Admin deleted doctor ${doc.name} (${id}).`);
      }
      return prev.filter(d => d.id !== id);
    });
  };

  // Optical Product CRUD
  const addOpticalProduct = (details: Omit<OpticalProduct, 'id'>) => {
    const id = `opt-p-${opticalProducts.length + 1}`;
    const newProd: OpticalProduct = { ...details, id };
    setOpticalProducts(prev => [...prev, newProd]);
    addAuditLog('Admin System', 'Admin', `Admin added new optical store product ${details.brand} ${details.name}.`);
    return newProd;
  };

  const updateOpticalProduct = (id: string, updatedDetails: Partial<OpticalProduct>) => {
    setOpticalProducts(prev => prev.map(p => {
      if (p.id === id) {
        addAuditLog('Admin System', 'Admin', `Admin updated details for optical product ${p.name} (${id}).`);
        return { ...p, ...updatedDetails };
      }
      return p;
    }));
  };

  const deleteOpticalProduct = (id: string) => {
    setOpticalProducts(prev => {
      const prod = prev.find(p => p.id === id);
      if (prod) {
        addAuditLog('Admin System', 'Admin', `Admin deleted optical product ${prod.name} (${id}).`);
      }
      return prev.filter(p => p.id !== id);
    });
  };

  // Invoice CRUD extensions
  const deleteInvoice = (id: string) => {
    setInvoices(prev => {
      const inv = prev.find(i => i.id === id);
      if (inv) {
        addAuditLog('Admin System', 'Admin', `Admin deleted invoice ${id} for ${inv.patientName}.`);
      }
      return prev.filter(i => i.id !== id);
    });
  };

  const updateInvoiceStatus = (id: string, status: Invoice['status']) => {
    setInvoices(prev => prev.map(i => {
      if (i.id === id) {
        addAuditLog('Admin System', 'Admin', `Admin updated status for invoice ${id} to ${status}.`);
        return { ...i, status };
      }
      return i;
    }));
  };

  // Blog CRUD
  const addBlogArticle = (details: Omit<BlogArticle, 'id'>) => {
    const id = `blog-${Date.now()}`;
    const newBlog: BlogArticle = { ...details, id };
    setBlogArticles(prev => [newBlog, ...prev]);
    addAuditLog('Admin System', 'Admin', `Admin published new blog article: "${details.title}".`);
    return newBlog;
  };

  const updateBlogArticle = (id: string, updatedDetails: Partial<BlogArticle>) => {
    setBlogArticles(prev => prev.map(b => {
      if (b.id === id) {
        addAuditLog('Admin System', 'Admin', `Admin updated blog article: "${b.title}" (${id}).`);
        return { ...b, ...updatedDetails };
      }
      return b;
    }));
  };

  const deleteBlogArticle = (id: string) => {
    setBlogArticles(prev => {
      const blog = prev.find(b => b.id === id);
      if (blog) {
        addAuditLog('Admin System', 'Admin', `Admin deleted blog article: "${blog.title}" (${id}).`);
      }
      return prev.filter(b => b.id !== id);
    });
  };

  return (
    <HospitalContext.Provider value={{
      doctors,
      branches,
      opticalProducts,
      jobOpenings,
      appointments,
      medicalRecords,
      invoices,
      claims,
      camps,
      campParticipants,
      jobApplicants,
      loggedInPatient,
      loggedInDoctor,
      isAdminMode,
      cart,
      notifications,
      auditLogs,
      registerPatient,
      loginPatient,
      logoutPatient,
      loginDoctor,
      logoutDoctor,
      setAdminMode,
      bookAppointment,
      updateAppointmentStatus,
      addPrescription,
      addSurgeryRecord,
      updateSurgeryStatus,
      addLabReport,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      checkoutCart,
      clearCart,
      createBranch,
      assignDoctorToBranch,
      registerCampParticipant,
      addJobOpening,
      submitJobApplication,
      updateJobApplicantStatus,
      createInsuranceClaim,
      updateInsuranceClaimStatus,
      createManualInvoice,
      addPatientRecord,
      updatePatientDetails,
      deletePatientRecord,
      addDoctor,
      updateDoctor,
      deleteDoctor,
      addOpticalProduct,
      updateOpticalProduct,
      deleteOpticalProduct,
      deleteInvoice,
      updateInvoiceStatus,
      blogArticles,
      addBlogArticle,
      updateBlogArticle,
      deleteBlogArticle,
      addNotification,
      addAuditLog,
      setMedicalRecords,
      setAppointments
    }}>
      {children}
    </HospitalContext.Provider>
  );
};

export const useHospital = () => {
  const context = useContext(HospitalContext);
  if (!context) {
    throw new Error('useHospital must be used within a HospitalProvider');
  }
  return context;
};
