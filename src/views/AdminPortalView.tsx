/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useHospital } from '../context/HospitalContext';
import { 
  BarChart4, 
  ShieldCheck, 
  ClipboardCheck, 
  Users, 
  Activity, 
  Coins, 
  Calendar,
  AlertTriangle,
  Plus,
  Trash2,
  Edit,
  Search,
  X,
  UserPlus,
  Pill,
  Glasses,
  Bed,
  Check,
  UserCheck,
  Clock,
  ChevronRight,
  Info,
  Sparkles,
  Lock,
  Unlock,
  Send,
  MapPin,
  User,
  Key,
  Phone,
  Printer
} from 'lucide-react';
import { EMR, Appointment, Invoice } from '../types';

type HMSRole = 
  | 'Admin' 
  | 'Receptionist' 
  | 'Doctor' 
  | 'Optometrist' 
  | 'Nurse' 
  | 'Pharmacist' 
  | 'Optical Staff' 
  | 'Patient';

export const AdminPortalView: React.FC = () => {
  const { 
    appointments, 
    invoices, 
    doctors,
    branches,
    medicalRecords,
    addPatientRecord,
    updatePatientDetails,
    deletePatientRecord,
    addDoctor,
    updateDoctor,
    deleteDoctor,
    opticalProducts,
    addOpticalProduct,
    updateOpticalProduct,
    deleteOpticalProduct,
    deleteInvoice,
    updateInvoiceStatus,
    bookAppointment,
    updateAppointmentStatus,
    createManualInvoice,
    addAuditLog,
    addNotification,
    notifications,
    auditLogs,
    setMedicalRecords,
    setAppointments,
    blogArticles,
    addBlogArticle,
    updateBlogArticle,
    deleteBlogArticle
  } = useHospital();

  // Authentication states
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [activeRole, setActiveRole] = useState<HMSRole>('Admin');
  const [loginMethod, setLoginMethod] = useState<'password' | 'otp'>('password');
  const [username, setUsername] = useState<string>('admin@disha.com');
  const [password, setPassword] = useState<string>('disha123');
  const [otpRequested, setOtpRequested] = useState<boolean>(false);
  const [generatedOtp, setGeneratedOtp] = useState<string>('');
  const [enteredOtp, setEnteredOtp] = useState<string>('');
  const [enable2FA, setEnable2FA] = useState<boolean>(false);
  const [twoFactorCode, setTwoFactorCode] = useState<string>('');
  const [twoFactorActive, setTwoFactorActive] = useState<boolean>(false);
  const [loginError, setLoginError] = useState<string>('');
  const [showForgot, setShowForgot] = useState<boolean>(false);
  const [forgotEmail, setForgotEmail] = useState<string>('');
  const [forgotSent, setForgotSent] = useState<boolean>(false);

  // Dynamic role-based CRUD tabs restriction helper
  const getTabsForRole = (role: HMSRole): string[] => {
    switch (role) {
      case 'Admin':
        return ['patients', 'doctors', 'records', 'billing', 'opticalProducts', 'opticalOrders', 'appointments', 'pharmacy', 'surgery', 'diagnostics', 'blogs'];
      case 'Receptionist':
        return ['patients', 'appointments', 'billing'];
      case 'Doctor':
        return ['patients', 'records', 'appointments', 'surgery'];
      case 'Optometrist':
        return ['patients', 'diagnostics'];
      case 'Nurse':
        return ['patients', 'records', 'surgery'];
      case 'Pharmacist':
        return ['pharmacy', 'records'];
      case 'Optical Staff':
        return ['opticalProducts', 'opticalOrders', 'billing'];
      case 'Patient':
        return ['records', 'appointments', 'billing'];
      default:
        return ['patients'];
    }
  };

  // Dynamic role-based metrics helper for Dashboard
  const getMetricsForRole = (role: HMSRole) => {
    switch(role) {
      case 'Receptionist':
        return [
          { title: "Today's Patient Check-ins", value: "142", desc: "OPD token desk active", change: "92% complete", changeType: "emerald", icon: Users },
          { title: "OPD Waiting Queue", value: "18", desc: "Mean wait time: 14 mins", change: "Normal flow", changeType: "emerald", icon: Clock },
          { title: "OPD Registration Fee", value: "₹ 71,000", desc: "Cash & UPI desk", change: "100% matched with slips", changeType: "emerald", icon: Coins },
          { title: "Pending Queue Slips", value: "5", desc: "To be allocated to doctors", change: "Requires action", changeType: "amber", icon: ClipboardCheck }
        ];
      case 'Doctor':
        return [
          { title: "Consultations Finished", value: "28", desc: "In-clinic patient count", change: "8 remaining", changeType: "indigo", icon: Users },
          { title: "EMR Diagnoses Issued", value: "19", desc: "Cataract & Glaucoma notes", change: "Syncing to database", changeType: "emerald", icon: ClipboardCheck },
          { title: "OT Surgeries Scheduled", value: "3", desc: "Phacoemulsification procedures", change: "1 completed today", changeType: "emerald", icon: Bed },
          { title: "Active EMR Prescriptions", value: "24", desc: "Pharmacies notified via barcode", change: "Auto-synced", changeType: "emerald", icon: Pill }
        ];
      case 'Optometrist':
        return [
          { title: "Visual Acuity Screens", value: "42", desc: "Auto-refractometer measurements", change: "Normal load", changeType: "emerald", icon: Activity },
          { title: "IOP Glaucoma Checks", value: "26", desc: "Tonometer readings mapped", change: "3 elevated warnings", changeType: "amber", icon: AlertTriangle },
          { title: "Spectacle Prescriptions", value: "31", desc: "Sent to Optical store", change: "95% accuracy", changeType: "emerald", icon: Glasses },
          { title: "Diagnostics Completed", value: "12", desc: "Macula scans & Topographies", change: "Fully finalized", changeType: "emerald", icon: ShieldCheck }
        ];
      case 'Nurse':
        return [
          { title: "Pre-Op Preparations", value: "14", desc: "Dilation drops & Vitals checked", change: "Ready for OT", changeType: "emerald", icon: Bed },
          { title: "Active Ward Beds", value: "8 / 12", desc: "Post-op recovery unit", change: "4 free slots", changeType: "indigo", icon: Users },
          { title: "Clinical Support Calls", value: "19", desc: "Patient monitoring loops", change: "All addressed", changeType: "emerald", icon: ClipboardCheck },
          { title: "Vitals Dispatched to EMR", value: "14", desc: "IPD electronic sync", change: "100% real-time match", changeType: "emerald", icon: ShieldCheck }
        ];
      case 'Pharmacist':
        return [
          { title: "Prescriptions Filled", value: "84", desc: "Barcoded EMR dispenser matching", change: "9 pending", changeType: "amber", icon: Pill },
          { title: "Total Drug Catalog Lines", value: "1,240", desc: "Ophthalmic medications active", change: "In-stock", changeType: "emerald", icon: ShieldCheck },
          { title: "Low Stock Alert Items", value: "2", desc: "Moxifloxacin Ophthalmic near zero", change: "Reorder triggered", changeType: "red", icon: AlertTriangle },
          { title: "Today's Pharmacy Revenue", value: "₹ 18,200", desc: "Direct dispensary checkout", change: "+15% vs yesterday", changeType: "emerald", icon: Coins }
        ];
      case 'Optical Staff':
        return [
          { title: "Spectacles Sold Today", value: "24", desc: "Premium custom sunglasses", change: "Target: 30", changeType: "indigo", icon: Glasses },
          { title: "Lens Fitting Orders", value: "12", desc: "Anti-glare blue-cut lenses", change: "4 ready for delivery", changeType: "emerald", icon: ClipboardCheck },
          { title: "Optical Catalog Inventory", value: "850", desc: "Active designer frames & cases", change: "Audit complete", changeType: "emerald", icon: ShieldCheck },
          { title: "Optical Store Revenue", value: "₹ 42,500", desc: "Premium progressive lenses", change: "+8% vs yesterday", changeType: "emerald", icon: Coins }
        ];
      case 'Patient':
        return [
          { title: "My Total EMR Records", value: "4", desc: "Active diagnoses & prescriptions", change: "Securely verified", changeType: "emerald", icon: ShieldCheck },
          { title: "Upcoming OPD Bookings", value: "1", desc: "Dr. Debasish Bhattacharya", change: "Jul 2, 10:30 AM", changeType: "indigo", icon: Calendar },
          { title: "Total Payments Paid", value: "₹ 5,500", desc: "Cashier invoice reference", change: "Paid via UPI", changeType: "emerald", icon: Coins },
          { title: "My Lab Reports", value: "2", desc: "OCT Macular scan results", change: "Ready for download", changeType: "emerald", icon: ClipboardCheck }
        ];
      case 'Admin':
      default:
        return [
          { title: "Today's Patients", value: "248", desc: "Total outpatient load", change: "+12% vs yesterday", changeType: "emerald", icon: Users },
          { title: "Appointments Today", value: "186", desc: "OPD bookings", change: "32 pending review", changeType: "amber", icon: Clock },
          { title: "Revenue Today", value: "₹ 1.82L", desc: "Consultation & tests", change: "Corporate & Cash", changeType: "emerald", icon: Coins },
          { title: "Surgeries Today", value: "14", desc: "Cataract phaco & LASIK cases", change: "OT pipeline active", changeType: "indigo", icon: Bed }
        ];
    }
  };

  // Sync CRUD tab selection when active role changes
  useEffect(() => {
    const allowed = getTabsForRole(activeRole);
    if (allowed.length > 0 && !allowed.includes(selectedCrudTab)) {
      setSelectedCrudTab(allowed[0] as any);
    }
  }, [activeRole]);

  // Core Layout Tabs
  const [activeTab, setActiveTab] = useState<'dashboard' | 'journey' | 'crud' | 'nav'>('dashboard');

  // Interactive Patient Journey State
  const [journeyStep, setJourneyStep] = useState<number>(1);
  const [journeyLog, setJourneyLog] = useState<string>('Select a step below to simulate the patient ophthalmic clinical pathway.');

  // CRUD Management States
  const [selectedCrudTab, setSelectedCrudTab] = useState<'appointments' | 'patients' | 'doctors' | 'records' | 'billing' | 'opticalProducts' | 'opticalOrders' | 'pharmacy' | 'surgery' | 'diagnostics' | 'blogs'>('patients');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isCrudModalOpen, setIsCrudModalOpen] = useState<boolean>(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [crudFormData, setCrudFormData] = useState<any>({});

  // Local state for Pharmacy & Optical items since context doesn't have local mutators for inventory
  const [pharmacyInventory, setPharmacyInventory] = useState<any[]>([
    { id: 'ph-1', name: 'Refresh Tears Eye Drops (0.5% CMC)', batch: 'RT-2026A', stock: 120, price: 140, expiry: '2027-12-01' },
    { id: 'ph-2', name: 'Systane Ultra Lubricant', batch: 'SY-9921', stock: 85, price: 420, expiry: '2026-08-15' },
    { id: 'ph-3', name: 'Moxifloxacin Ophthalmic (Moxicip)', batch: 'MX-4001', stock: 15, price: 180, expiry: '2026-07-20' }, // near expiry warning
    { id: 'ph-4', name: 'Prednisolone Acetate Drops', batch: 'PR-102', stock: 60, price: 210, expiry: '2027-01-10' }
  ]);

  const [opticalOrders, setOpticalOrders] = useState<any[]>([
    { id: 'opt-1', patientName: 'Anusha Sen', productName: 'Ray-Ban Aviator Matte', lensType: 'Progressive Blue-Cut 1.6', amount: 5500, deliveryStatus: 'In Progress' },
    { id: 'opt-2', patientName: 'Somnath Chatterjee', productName: 'Oakley Pitchman Clear', lensType: 'Single Vision Anti-Glare', amount: 3200, deliveryStatus: 'Delivered' }
  ]);

  const [surgerySchedules, setSurgerySchedules] = useState<any[]>([
    { id: 'surg-1', patientName: 'Somnath Chatterjee', surgeryType: 'Cataract Phaco + Multifocal IOL', surgeonName: 'Dr. Debasish Bhattacharya', otDate: '2026-07-02', status: 'Scheduled' },
    { id: 'surg-2', patientName: 'Kabir Das', surgeryType: 'Bilateral Femto-LASIK correction', surgeonName: 'Dr. Samar K. Basak', otDate: '2026-07-05', status: 'Scheduled' }
  ]);

  const [diagnosticLabReports, setDiagnosticLabReports] = useState<any[]>([
    { id: 'diag-1', patientName: 'Anusha Sen', testName: 'OCT Macula Scan & Topography', result: 'Central macular thickness 240um. Normal foveal contour.', date: '2026-06-23' },
    { id: 'diag-2', patientName: 'Priya Mukherjee', testName: 'Fundus Photography (Right Eye)', result: 'Cup-to-disc ratio 0.4. Healthy neuroretinal rim.', date: '2026-06-28' }
  ]);

  // Pre-configured medical staff credentials for easy quick-access
  const STAFF_CREDENTIALS = [
    { role: 'Admin', email: 'admin@disha.com', pass: 'disha123', name: 'Admin Command Desk', desc: 'Central Enterprise HMS Controller' },
    { role: 'Receptionist', email: 'reception@disha.com', pass: 'reception123', name: 'Tanima Roy', desc: 'OPD Queue Check-in Desk' },
    { role: 'Doctor', email: 'debasish@disha.com', pass: 'doctor123', name: 'Dr. Debasish Bhattacharya', desc: 'Chief Cataract & IOL Surgeon' },
    { role: 'Optometrist', email: 'subhashish@disha.com', pass: 'opto123', name: 'Subhashish Dey (R.Opt)', desc: 'Bilateral Vision Refraction Specialist' },
    { role: 'Nurse', email: 'minati@disha.com', pass: 'nurse123', name: 'Minati Banerjee (R.N)', desc: 'Pre-op Ward & Vitals Monitoring' },
    { role: 'Pharmacist', email: 'sanjay@disha.com', pass: 'pharma123', name: 'Sanjay Dutt', desc: 'Pharmacy Inventory Dispenser' },
    { role: 'Optical Staff', email: 'optical@disha.com', pass: 'optical123', name: 'Reena Paul', desc: 'Optical Frames Consultant' },
    { role: 'Patient', email: 'anusha.gmcsco@gmail.com', pass: 'patient123', name: 'Anusha Sen', desc: 'Registered Patient Member' }
  ];

  // Auto fill credentials
  const selectQuickProfile = (profile: typeof STAFF_CREDENTIALS[0]) => {
    setActiveRole(profile.role as HMSRole);
    setUsername(profile.email);
    setPassword(profile.pass);
    setOtpRequested(false);
    setLoginError('');
  };

  // Generate Simulated OTP
  const triggerSendOtp = () => {
    if (!username) {
      setLoginError('Please enter Email / Username / Mobile contact first.');
      return;
    }
    const otp = Math.floor(1000 + Math.random() * 9000).toString();
    setGeneratedOtp(otp);
    setOtpRequested(true);
    setLoginError('');
    alert(`[Simulated Secure OTP Dispatched] Code: ${otp}\n(A real SMS & WhatsApp gateway packet has been simulation-triggered for ${username})`);
  };

  // Login handler
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginMethod === 'otp') {
      if (enteredOtp !== generatedOtp) {
        setLoginError('Incorrect 4-digit security code. Please try again.');
        return;
      }
    } else {
      const match = STAFF_CREDENTIALS.find(c => c.email.toLowerCase() === username.trim().toLowerCase() && c.pass === password);
      if (!match && username !== 'admin@disha.com') {
        setLoginError('Invalid username email or passcode.');
        return;
      }
    }

    if (enable2FA && !twoFactorActive) {
      setTwoFactorActive(true);
      setLoginError('');
      return;
    }

    if (twoFactorActive && twoFactorCode !== '123456') {
      setLoginError('Invalid 2FA security key. (Hint: Use 123456 for testing)');
      return;
    }

    // Success login
    setIsLoggedIn(true);
    setLoginError('');
    setTwoFactorActive(false);
    addAuditLog(username, 'System', `Successfully authenticated as ${activeRole} via Enterprise Gatekeeper.`);
  };

  // Handle simulate patient journey steps
  const runJourneySimulation = (step: number) => {
    setJourneyStep(step);
    let log = '';
    const samplePatientName = "Anusha Sen";
    const sampleEmail = "anusha.gmcsco@gmail.com";
    const sampleMobile = "+91 98300 12345";

    switch(step) {
      case 1:
        log = `Step 1 Simulating: Patient ${samplePatientName} booked an online OPD checkup for Cataract Consultation. Token T-248 generated and WhatsApp notice dispatched.`;
        bookAppointment({
          patientName: samplePatientName,
          mobileNumber: sampleMobile,
          email: sampleEmail,
          doctorId: 'doc-1',
          doctorName: 'Dr. Debasish Bhattacharya',
          department: 'Cataract Surgery',
          branchId: 'br-1',
          branchName: 'Disha Barrackpore (HQ)',
          date: new Date().toISOString().split('T')[0],
          timeSlot: '10:00 - 10:30 AM',
          symptoms: 'Cloudy vision, high glare sensitivity during driving.',
          consultationType: 'In-Person'
        });
        addNotification('WhatsApp', sampleMobile, 'Booking Confirmed', `Dear ${samplePatientName}, Token T-248 is scheduled with Dr. Debasish at Barrackpore.`);
        break;
      case 2:
        log = `Step 2 Simulating: Patient check-in at Disha Front Desk. Receptionist collected ₹500 OPD Fee, printed consultation slip, and updated live patient status to "OPD Waiting Queue".`;
        addAuditLog('Receptionist', 'Admin', `Checked in ${samplePatientName} at counter. Ticket ID: OPD-248.`);
        break;
      case 3:
        log = `Step 3 Simulating: Optometrist ran refraction visual testing. Recorded Visual Acuity: RE 6/12, LE 6/18. Intraocular Pressure (IOP): 16 mmHg. Refraction logs updated in EMR.`;
        addAuditLog('Optometrist', 'System', `Recorded refraction metrics for patient ${samplePatientName}.`);
        break;
      case 4:
        log = `Step 4 Simulating: Dr. Debasish Bhattacharya performed slit-lamp examination. Diagnosis: Mature nuclear cataract in right eye. Recommended Phacoemulsification surgery with Multifocal IOL. Prescribed CMC eye drops.`;
        addAuditLog('Doctor', 'Doctor', `Completed clinical exam for ${samplePatientName}. Advised Cataract OT.`);
        break;
      case 5:
        log = `Step 5 Simulating: Diagnostics Lab uploaded high-resolution optical coherence tomography (OCT) macular scans and Corneal Topography report to the patient's record.`;
        const newDiag = { id: `diag-${Date.now()}`, patientName: samplePatientName, testName: 'OCT Macular Screen', result: 'Clear retinal layers, safe for premium IOL implant.', date: new Date().toISOString().split('T')[0] };
        setDiagnosticLabReports(prev => [newDiag, ...prev]);
        break;
      case 6:
        log = `Step 6 Simulating: Surgery Scheduler registered Patient for Right Eye Cataract Phaco Surgery in OT-2. Generated clinical consent sheet and reserved Alcon AcrySof IQ Lens implant.`;
        const newOT = { id: `surg-${Date.now()}`, patientName: samplePatientName, surgeryType: 'Cataract Phaco + AcrySof Lens', surgeonName: 'Dr. Debasish Bhattacharya', otDate: new Date().toISOString().split('T')[0], status: 'Scheduled' };
        setSurgerySchedules(prev => [newOT, ...prev]);
        break;
      case 7:
        log = `Step 7 Simulating: Hospital Pharmacist verified prescription in system, updated stock counts, and dispensed Refresh Tears eye drops.`;
        setPharmacyInventory(prev => prev.map(item => item.id === 'ph-1' ? { ...item, stock: item.stock - 1 } : item));
        break;
      case 8:
        log = `Step 8 Simulating: Optical shop counselor measured Pupillary Distance (PD: 64mm), helped select premium lightweight frame, and placed progressive lens order.`;
        const newOptOrder = { id: `opt-${Date.now()}`, patientName: samplePatientName, productName: 'Lightweight Rimless Frame', lensType: 'Progressive Blue-Cut', amount: 4800, deliveryStatus: 'In Progress' };
        setOpticalOrders(prev => [newOptOrder, ...prev]);
        break;
      case 9:
        log = `Step 9 Simulating: Hospital Cashier compiled master OPD, diagnostics, and optical billing. Total Bill: ₹2,006 + ₹4,800. Approved star health cashless claim and processed payment.`;
        createManualInvoice({
          patientName: samplePatientName,
          patientEmail: sampleEmail,
          paymentMode: 'UPI',
          items: [
            { description: 'OPD Eye Consultation & Refraction', amount: 500, quantity: 1 },
            { description: 'OCT Macula & Slit Lamp Screen', amount: 1500, quantity: 1 },
            { description: 'Progressive Eyeglasses Order', amount: 4800, quantity: 1 }
          ]
        });
        break;
      case 10:
        log = `Step 10 Simulating: Patient Portal unlocked. Patient logged in to view electronic medical records (EMR), download diagnostic PDF reports, and chat with care desk.`;
        addAuditLog('Patient', 'Patient', 'Logged into Patient Portal to download digital diagnostic documents.');
        break;
    }
    setJourneyLog(log);
  };

  // CRUD Actions
  const getCrudDataList = () => {
    switch(selectedCrudTab) {
      case 'appointments': return appointments;
      case 'patients': return medicalRecords;
      case 'doctors': return doctors;
      case 'records': 
        const allRecords: any[] = [];
        medicalRecords.forEach(patient => {
          patient.diagnoses.forEach(diag => {
            allRecords.push({
              id: `${patient.id}-diag-${diag.date}`,
              patientId: patient.id,
              patientName: patient.patientName,
              patientEmail: patient.patientEmail,
              type: 'Diagnosis',
              title: diag.title,
              doctorName: diag.doctorName,
              date: diag.date,
              notes: diag.notes
            });
          });
          patient.prescriptions.forEach(rx => {
            allRecords.push({
              id: rx.id,
              patientId: patient.id,
              patientName: patient.patientName,
              patientEmail: patient.patientEmail,
              type: 'Prescription',
              title: `Rx: ${rx.diagnosis}`,
              doctorName: rx.doctorName,
              date: rx.date,
              notes: rx.medicines.map(m => `${m.medicine} (${m.dosage})`).join(', ')
            });
          });
          patient.labReports.forEach(lab => {
            allRecords.push({
              id: lab.id,
              patientId: patient.id,
              patientName: patient.patientName,
              patientEmail: patient.patientEmail,
              type: 'Lab Report',
              title: lab.testName,
              doctorName: 'Diagnostic Lab',
              date: lab.date,
              notes: lab.result
            });
          });
          patient.surgeryReports?.forEach(surg => {
            allRecords.push({
              id: surg.id,
              patientId: patient.id,
              patientName: patient.patientName,
              patientEmail: patient.patientEmail,
              type: 'Surgery',
              title: surg.procedure,
              doctorName: surg.surgeonName,
              date: surg.date,
              notes: surg.notes,
              status: surg.status
            });
          });
        });
        return allRecords;
      case 'billing': return invoices;
      case 'opticalProducts': return opticalProducts;
      case 'opticalOrders': return opticalOrders;
      case 'pharmacy': return pharmacyInventory;
      case 'surgery': return surgerySchedules;
      case 'diagnostics': return diagnosticLabReports;
      case 'blogs': return blogArticles;
    }
  };

  const handleDeleteCrudItem = (id: string) => {
    if (!confirm('Are you sure you want to delete this record?')) return;
    
    switch(selectedCrudTab) {
      case 'patients':
        deletePatientRecord(id);
        break;
      case 'doctors':
        deleteDoctor(id);
        break;
      case 'records':
        // Deleting clinical sub-records from EMR
        setMedicalRecords(prev => prev.map(patient => {
          const updatedRx = patient.prescriptions.filter(rx => rx.id !== id);
          const updatedLab = patient.labReports.filter(lab => lab.id !== id);
          const updatedSurg = patient.surgeryReports?.filter(surg => surg.id !== id) || [];
          const updatedDiag = patient.diagnoses.filter(diag => `${patient.id}-diag-${diag.date}` !== id);

          return {
            ...patient,
            prescriptions: updatedRx,
            labReports: updatedLab,
            surgeryReports: updatedSurg,
            diagnoses: updatedDiag
          };
        }));
        break;
      case 'billing':
        deleteInvoice(id);
        break;
      case 'opticalProducts':
        deleteOpticalProduct(id);
        break;
      case 'opticalOrders':
        setOpticalOrders(prev => prev.filter(i => i.id !== id));
        break;
      case 'pharmacy':
        setPharmacyInventory(prev => prev.filter(i => i.id !== id));
        break;
      case 'surgery':
        setSurgerySchedules(prev => prev.filter(i => i.id !== id));
        break;
      case 'diagnostics':
        setDiagnosticLabReports(prev => prev.filter(i => i.id !== id));
        break;
      case 'blogs':
        deleteBlogArticle(id);
        break;
      case 'appointments':
        // set appointment to cancelled
        updateAppointmentStatus(id, 'Cancelled');
        break;
    }
    addAuditLog(activeRole, 'Admin', `Deleted a record from ${selectedCrudTab} dataset.`);
  };

  const handleOpenAddForm = () => {
    setEditingItem(null);
    setCrudFormData({});
    setIsCrudModalOpen(true);
  };

  const handleOpenEditForm = (item: any) => {
    setEditingItem(item);
    setCrudFormData({ ...item });
    setIsCrudModalOpen(true);
  };

  const handleSaveCrudItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingItem) {
      // EDIT MODE
      switch(selectedCrudTab) {
        case 'patients':
          updatePatientDetails(editingItem.id, crudFormData);
          break;
        case 'doctors':
          updateDoctor(editingItem.id, {
            name: crudFormData.name,
            specialization: crudFormData.specialization,
            experience: Number(crudFormData.experience) || 5,
            qualification: crudFormData.qualification,
            availability: typeof crudFormData.availability === 'string' 
              ? (crudFormData.availability as string).split(',').map(s => s.trim())
              : crudFormData.availability,
            rating: Number(crudFormData.rating) || 4.8
          });
          break;
        case 'records':
          setMedicalRecords(prev => prev.map(patient => {
            if (crudFormData.type === 'Diagnosis') {
              const diagnoses = patient.diagnoses.map(diag => {
                if (`${patient.id}-diag-${diag.date}` === editingItem.id) {
                  return { ...diag, title: crudFormData.title, notes: crudFormData.notes, doctorName: crudFormData.doctorName };
                }
                return diag;
              });
              return { ...patient, diagnoses };
            } else if (crudFormData.type === 'Prescription') {
              const prescriptions = patient.prescriptions.map(rx => {
                if (rx.id === editingItem.id) {
                  return { ...rx, diagnosis: crudFormData.title.replace('Rx: ', ''), doctorName: crudFormData.doctorName };
                }
                return rx;
              });
              return { ...patient, prescriptions };
            } else if (crudFormData.type === 'Lab Report') {
              const labReports = patient.labReports.map(lab => {
                if (lab.id === editingItem.id) {
                  return { ...lab, testName: crudFormData.title, result: crudFormData.notes };
                }
                return lab;
              });
              return { ...patient, labReports };
            } else if (crudFormData.type === 'Surgery') {
              const surgeryReports = patient.surgeryReports?.map(surg => {
                if (surg.id === editingItem.id) {
                  return { ...surg, procedure: crudFormData.title, surgeonName: crudFormData.doctorName, notes: crudFormData.notes, status: crudFormData.status || surg.status };
                }
                return surg;
              }) || [];
              return { ...patient, surgeryReports };
            }
            return patient;
          }));
          break;
        case 'billing':
          updateInvoiceStatus(editingItem.id, crudFormData.status);
          break;
        case 'opticalProducts':
          updateOpticalProduct(editingItem.id, {
            name: crudFormData.name,
            brand: crudFormData.brand,
            category: crudFormData.category,
            price: Number(crudFormData.price) || 0,
            stock: Number(crudFormData.stock) || 0,
            description: crudFormData.description || ''
          });
          break;
        case 'opticalOrders':
          setOpticalOrders(prev => prev.map(i => i.id === editingItem.id ? { ...i, ...crudFormData } : i));
          break;
        case 'pharmacy':
          setPharmacyInventory(prev => prev.map(i => i.id === editingItem.id ? { ...i, ...crudFormData } : i));
          break;
        case 'surgery':
          setSurgerySchedules(prev => prev.map(i => i.id === editingItem.id ? { ...i, ...crudFormData } : i));
          break;
        case 'diagnostics':
          setDiagnosticLabReports(prev => prev.map(i => i.id === editingItem.id ? { ...i, ...crudFormData } : i));
          break;
        case 'blogs':
          updateBlogArticle(editingItem.id, {
            title: crudFormData.title,
            category: crudFormData.category,
            summary: crudFormData.summary,
            content: crudFormData.content,
            author: crudFormData.author,
            readTime: crudFormData.readTime,
            image: crudFormData.image
          });
          break;
        case 'appointments':
          setAppointments(prev => prev.map(i => i.id === editingItem.id ? { ...i, ...crudFormData } : i));
          break;
      }
      addAuditLog(activeRole, 'Admin', `Edited record in ${selectedCrudTab} ID: ${editingItem.id}`);
    } else {
      // ADD MODE
      const newId = `item-${Math.floor(1000 + Math.random() * 9000)}`;
      switch(selectedCrudTab) {
        case 'patients':
          addPatientRecord({
            patientName: crudFormData.patientName || 'Unnamed Patient',
            patientEmail: crudFormData.patientEmail || 'patient@gmail.com',
            patientMobile: crudFormData.patientMobile || '+91 99999 99999',
            dob: crudFormData.dob || '1990-01-01',
            gender: crudFormData.gender || 'Male',
            medicalHistory: crudFormData.medicalHistory || 'None',
            allergies: crudFormData.allergies || 'None'
          });
          break;
        case 'doctors':
          addDoctor({
            name: crudFormData.name || 'Dr. New Clinician',
            specialization: crudFormData.specialization || 'General Ophthalmology',
            experience: Number(crudFormData.experience) || 5,
            qualification: crudFormData.qualification || 'MBBS, MS (Ophth)',
            availability: typeof crudFormData.availability === 'string' 
              ? (crudFormData.availability as string).split(',').map(s => s.trim())
              : ['Mon-Fri 9:00 AM - 1:00 PM'],
            image: crudFormData.image || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200',
            branchId: crudFormData.branchId || 'br-1',
            rating: 4.8
          });
          break;
        case 'records':
          const targetPatientEmail = crudFormData.patientEmail;
          if (!targetPatientEmail) {
            alert('Please specify a patient email to attach the clinical record to.');
            return;
          }
          const recordType = crudFormData.type || 'Diagnosis';
          setMedicalRecords(prev => prev.map(patient => {
            if (patient.patientEmail.toLowerCase() === targetPatientEmail.toLowerCase()) {
              if (recordType === 'Diagnosis') {
                const newDiagnosis = {
                  date: new Date().toISOString().split('T')[0],
                  title: crudFormData.title || 'General Examination',
                  doctorName: crudFormData.doctorName || 'Dr. Samar K. Basak',
                  notes: crudFormData.notes || 'Normal clear visual fields.'
                };
                return { ...patient, diagnoses: [newDiagnosis, ...patient.diagnoses] };
              } else if (recordType === 'Prescription') {
                const rxId = `rx-${Math.floor(100 + Math.random() * 900)}`;
                const newRx = {
                  id: rxId,
                  appointmentId: `manual-${Math.floor(100 + Math.random() * 900)}`,
                  patientName: patient.patientName,
                  patientEmail: patient.patientEmail,
                  doctorName: crudFormData.doctorName || 'Dr. Samar K. Basak',
                  date: new Date().toISOString().split('T')[0],
                  diagnosis: crudFormData.title || 'Refractive Error',
                  medicines: [
                    { medicine: crudFormData.notes || 'Lubricant Eye Drops', dosage: '1 drop', duration: '30 days', instructions: '3 times daily' }
                  ]
                };
                return { ...patient, prescriptions: [newRx, ...patient.prescriptions] };
              } else if (recordType === 'Lab Report') {
                const labId = `lab-${Math.floor(100 + Math.random() * 900)}`;
                const newLab = {
                  id: labId,
                  patientName: patient.patientName,
                  patientEmail: patient.patientEmail,
                  testName: crudFormData.title || 'Visual Field Analyser',
                  date: new Date().toISOString().split('T')[0],
                  result: crudFormData.notes || 'Normal sensitivity in both eyes.',
                  status: 'Finalized' as const
                };
                return { ...patient, labReports: [newLab, ...patient.labReports] };
              } else if (recordType === 'Surgery') {
                const surgId = `surg-${Math.floor(1000 + Math.random() * 9000)}`;
                const newSurg = {
                  id: surgId,
                  patientName: patient.patientName,
                  patientEmail: patient.patientEmail,
                  surgeonName: crudFormData.doctorName || 'Dr. Debasish Bhattacharya',
                  procedure: crudFormData.title || 'Cataract Phacoemulsification',
                  date: new Date().toISOString().split('T')[0],
                  notes: crudFormData.notes || 'Planned for right eye under local anesthesia.',
                  status: 'Scheduled' as const
                };
                return { ...patient, surgeryReports: [newSurg, ...patient.surgeryReports] };
              }
            }
            return patient;
          }));
          break;
        case 'billing':
          createManualInvoice({
            patientName: crudFormData.patientName || 'Walk-in Patient',
            patientEmail: crudFormData.patientEmail || 'walkin@disha.com',
            paymentMode: crudFormData.paymentMode || 'UPI',
            items: [{ description: crudFormData.itemDescription || 'OPD Eye Consultation Service', amount: Number(crudFormData.amount) || 500, quantity: 1 }]
          });
          break;
        case 'opticalProducts':
          addOpticalProduct({
            name: crudFormData.name || 'New Premium Frame',
            brand: crudFormData.brand || 'Disha Optics',
            category: (crudFormData.category as any) || 'Frames',
            price: Number(crudFormData.price) || 1200,
            stock: Number(crudFormData.stock) || 50,
            image: crudFormData.image || 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&q=80&w=200',
            description: crudFormData.description || 'Flexible light-weight TR90 frames with anti-reflective lenses.'
          });
          break;
        case 'opticalOrders':
          setOpticalOrders(prev => [...prev, { id: newId, ...crudFormData }]);
          break;
        case 'pharmacy':
          setPharmacyInventory(prev => [...prev, { id: newId, ...crudFormData }]);
          break;
        case 'surgery':
          setSurgerySchedules(prev => [...prev, { id: newId, ...crudFormData }]);
          break;
        case 'diagnostics':
          setDiagnosticLabReports(prev => [...prev, { id: newId, ...crudFormData }]);
          break;
        case 'blogs':
          addBlogArticle({
            title: crudFormData.title || 'Untitled Article',
            category: crudFormData.category || 'Eye Care Tips',
            summary: crudFormData.summary || 'Summary of the article.',
            content: crudFormData.content || 'Full content goes here.',
            author: crudFormData.author || 'Dr. Debasish Bhattacharya',
            date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
            readTime: crudFormData.readTime || '5 min read',
            image: crudFormData.image || 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=300'
          });
          break;
        case 'appointments':
          bookAppointment({
            patientName: crudFormData.patientName || 'New Patient',
            mobileNumber: crudFormData.mobileNumber || '+91 98765 43210',
            email: crudFormData.email || 'test@gmail.com',
            doctorId: crudFormData.doctorId || 'doc-1',
            doctorName: crudFormData.doctorName || 'Dr. Debasish Bhattacharya',
            department: crudFormData.department || 'Ophthalmic Clinic',
            branchId: crudFormData.branchId || 'br-1',
            branchName: 'Disha Barrackpore (HQ)',
            date: crudFormData.date || new Date().toISOString().split('T')[0],
            timeSlot: crudFormData.timeSlot || '10:00 - 10:30 AM',
            symptoms: crudFormData.symptoms || 'General screen',
            consultationType: 'In-Person'
          });
          break;
      }
      addAuditLog(activeRole, 'Admin', `Added new record to ${selectedCrudTab} dataset.`);
    }
    setIsCrudModalOpen(false);
  };

  // Render Login Gatekeeper Screen
  if (!isLoggedIn) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12" id="hms-secure-gatekeeper">
        <div className="bg-white border border-slate-200 rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-12">
          
          {/* Accent Side Column */}
          <div className="md:col-span-5 bg-gradient-to-br from-blue-950 via-slate-950 to-slate-900 p-8 text-white flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 rounded-full bg-blue-500/10 blur-xl"></div>
            <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-48 h-48 rounded-full bg-indigo-500/10 blur-xl"></div>
            
            <div className="space-y-6 relative z-10">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center font-black text-white text-base shadow-lg shadow-emerald-500/30">D</div>
                <span className="font-black text-base tracking-tight">Disha Eye Hospital</span>
              </div>
              
              <div className="space-y-2 pt-6">
                <span className="bg-emerald-600/30 text-emerald-400 border border-emerald-500/20 text-[9px] font-extrabold uppercase px-2.5 py-0.5 rounded-full tracking-wider inline-block">Enterprise Gatekeeper</span>
                <h2 className="text-xl font-extrabold leading-tight">Central HMS Admin &amp; Clinical ERP</h2>
                <p className="text-[11px] text-indigo-200/80 leading-relaxed">
                  Secure access-controlled gateway to manage electronic medical records (EMR), live outpatient queuing, ophthalmic diagnostics, optical billing, and OT schedules.
                </p>
              </div>
            </div>

            <div className="border-t border-slate-800 pt-6 mt-8 space-y-3 relative z-10">
              <div className="flex items-center space-x-2 text-[10px] text-slate-400">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>HIPAA &amp; NABH Security Locked</span>
              </div>
              <p className="text-[9px] text-slate-500 leading-normal">
                This system is reserved exclusively for authorized medical staff. All access is auditable under West Bengal Health guidelines.
              </p>
            </div>
          </div>

          {/* Login Form and Interactive Roles */}
          <div className="md:col-span-7 p-8 flex flex-col justify-between bg-slate-50/50">
            <div className="space-y-6">
              
              {/* Header */}
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-black text-slate-900">Hospital Staff Sign-In</h3>
                  <p className="text-xs text-slate-400">Enter secure keys or select a quick-test staff profile below</p>
                </div>
                <select
                  value={activeRole}
                  onChange={(e) => {
                    const selected = e.target.value as HMSRole;
                    setActiveRole(selected);
                    const matched = STAFF_CREDENTIALS.find(p => p.role === selected);
                    if (matched) {
                      setUsername(matched.email);
                      setPassword(matched.pass);
                    }
                  }}
                  className="bg-white border border-slate-200 rounded-lg text-xs py-1 px-2 focus:outline-none font-bold text-slate-700 hover:border-slate-300 transition-colors"
                >
                  <option value="Admin">Admin</option>
                  <option value="Receptionist">Receptionist</option>
                  <option value="Doctor">Doctor</option>
                  <option value="Optometrist">Optometrist</option>
                  <option value="Nurse">Nurse</option>
                  <option value="Pharmacist">Pharmacist</option>
                  <option value="Optical Staff">Optical Staff</option>
                  <option value="Patient">Patient</option>
                </select>
              </div>

              {loginError && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-xs p-3 rounded-xl flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse"></div>
                  <span>{loginError}</span>
                </div>
              )}

              {showForgot ? (
                /* Forgot Password Panel */
                <div className="space-y-4 bg-white p-5 rounded-2xl border border-slate-200 animate-fadeIn">
                  <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center">
                    <Lock className="w-4 h-4 mr-2 text-indigo-600" />
                    Reset Access Key
                  </h4>
                  <p className="text-3xs text-slate-500">Please provide your authorized hospital email address to receive password retrieval link.</p>
                  {forgotSent ? (
                    <div className="text-xs text-emerald-700 bg-emerald-50 p-2.5 rounded-lg font-medium">
                      ✓ Recovery instruction link sent! Check your inbox or system notifications log.
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <input 
                        type="email"
                        value={forgotEmail}
                        onChange={(e) => setForgotEmail(e.target.value)}
                        placeholder="doctor@disha.com"
                        className="w-full text-xs p-2 bg-slate-50 border rounded-lg focus:outline-none"
                      />
                      <div className="flex space-x-2 pt-1">
                        <button type="button" onClick={() => setShowForgot(false)} className="px-3 py-1.5 border rounded-lg text-xs font-bold text-slate-600">Back</button>
                        <button type="button" onClick={() => setForgotSent(true)} className="px-3 py-1.5 bg-blue-950 text-white rounded-lg text-xs font-bold">Send Recovery Link</button>
                      </div>
                    </div>
                  )}
                </div>
              ) : twoFactorActive ? (
                /* 2-Factor Authentication Screen */
                <form onSubmit={handleLogin} className="space-y-4 bg-indigo-50/50 p-5 rounded-2xl border border-indigo-100 animate-fadeIn">
                  <div className="space-y-1">
                    <span className="text-[10px] bg-indigo-600 text-white font-extrabold px-2 py-0.5 rounded-full uppercase tracking-widest inline-block mb-1">STAGE 2: TWO-FACTOR KEY</span>
                    <h4 className="text-xs font-black text-slate-900">Enter your dynamic 2FA Passcode</h4>
                    <p className="text-3xs text-indigo-900/60 leading-relaxed">An authentication credential check is active for security. Please type the secure code displayed in your mobile generator app.</p>
                  </div>
                  <div className="space-y-2">
                    <input 
                      type="text"
                      maxLength={6}
                      value={twoFactorCode}
                      onChange={(e) => setTwoFactorCode(e.target.value)}
                      placeholder="e.g. 123456"
                      className="w-full text-center text-lg font-mono tracking-widest p-2 bg-white border-2 border-indigo-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-600 text-indigo-950 font-bold"
                    />
                    <p className="text-3xs text-indigo-800 text-center font-medium">Hint: Enter **123456** to pass the testing simulation</p>
                  </div>
                  <button type="submit" className="w-full py-2 bg-indigo-950 hover:bg-slate-900 text-white text-xs font-bold rounded-xl cursor-pointer">
                    Verify Secure Passcode
                  </button>
                </form>
              ) : (
                /* Primary Login Screen */
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="flex justify-start space-x-4 border-b border-slate-200 pb-2">
                    <button 
                      type="button" 
                      onClick={() => { setLoginMethod('password'); setOtpRequested(false); }}
                      className={`text-xs font-black pb-1 ${loginMethod === 'password' ? 'text-blue-900 border-b-2 border-blue-900' : 'text-slate-400'}`}
                    >
                      Password Access
                    </button>
                    <button 
                      type="button" 
                      onClick={() => setLoginMethod('otp')}
                      className={`text-xs font-black pb-1 ${loginMethod === 'otp' ? 'text-blue-900 border-b-2 border-blue-900' : 'text-slate-400'}`}
                    >
                      OTP Direct Secure Login
                    </button>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Username / Email / Mobile</label>
                    <div className="relative">
                      <User className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                      <input 
                        type="text" 
                        required
                        value={username} 
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-900"
                        placeholder="Staff Email or Phone Number"
                      />
                    </div>
                  </div>

                  {loginMethod === 'password' ? (
                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Access Key Code</label>
                        <button type="button" onClick={() => setShowForgot(true)} className="text-[10px] text-indigo-700 font-bold hover:underline">Forgot Password?</button>
                      </div>
                      <div className="relative">
                        <Key className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                        <input 
                          type="password" 
                          required
                          value={password} 
                          onChange={(e) => setPassword(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-900"
                          placeholder="••••••••"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="flex justify-between items-end">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Verification OTP Code</label>
                        <button 
                          type="button" 
                          onClick={triggerSendOtp}
                          className="text-3xs bg-indigo-50 border border-indigo-200 text-indigo-700 font-bold px-2 py-1 rounded hover:bg-indigo-100"
                        >
                          {otpRequested ? 'Resend Security Code' : 'Generate SMS/WhatsApp OTP'}
                        </button>
                      </div>
                      <input 
                        type="text" 
                        required={loginMethod === 'otp'}
                        disabled={!otpRequested}
                        value={enteredOtp} 
                        maxLength={4}
                        onChange={(e) => setEnteredOtp(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-mono tracking-widest text-center focus:outline-none focus:ring-1 focus:ring-blue-900 disabled:bg-slate-100 text-slate-800"
                        placeholder={otpRequested ? 'Enter 4-Digit OTP' : 'Request OTP Code First'}
                      />
                    </div>
                  )}

                  {/* 2-Factor Authentication checkbox */}
                  <div className="flex items-center space-x-2 bg-slate-100/50 p-2.5 rounded-lg border border-slate-200">
                    <input 
                      type="checkbox" 
                      id="2fa-checkbox"
                      checked={enable2FA}
                      onChange={(e) => setEnable2FA(e.target.checked)}
                      className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                    />
                    <label htmlFor="2fa-checkbox" className="text-3xs text-slate-600 font-bold uppercase tracking-wider select-none cursor-pointer flex items-center">
                      <Lock className="w-3.5 h-3.5 mr-1 text-indigo-600" />
                      Require 2-Factor Authentication Secure Stage
                    </label>
                  </div>

                  <button 
                    type="submit" 
                    className="w-full bg-blue-950 hover:bg-slate-900 text-white font-black text-xs py-2.5 rounded-xl cursor-pointer transition-all shadow-md shadow-blue-950/15 flex items-center justify-center space-x-1"
                  >
                    <UserCheck className="w-3.5 h-3.5 mr-1" />
                    <span>Authenticate {activeRole} Session</span>
                  </button>
                </form>
              )}

              {/* Quick Staff Login Helper Cards */}
              <div className="space-y-2 pt-4 border-t border-slate-200">
                <div className="flex justify-between items-center">
                  <span className="text-[9px] font-extrabold uppercase text-indigo-900 tracking-wider">Quick-Fill Simulated Staff Profiles</span>
                  <span className="bg-indigo-100 text-indigo-800 text-[8px] font-extrabold px-1.5 py-0.5 rounded uppercase">Test Panel</span>
                </div>
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 max-h-40 overflow-y-auto pr-1">
                  {STAFF_CREDENTIALS.map((profile, i) => (
                    <button 
                      key={i} 
                      type="button"
                      onClick={() => selectQuickProfile(profile)}
                      className={`p-2 rounded-xl border text-left cursor-pointer transition-all hover:bg-white hover:border-slate-300 ${
                        activeRole === profile.role 
                          ? 'bg-blue-50 border-blue-300 ring-2 ring-blue-900/5' 
                          : 'bg-white/80 border-slate-200/80'
                      }`}
                    >
                      <span className="font-bold text-3xs text-slate-950 block truncate">{profile.name}</span>
                      <span className="text-[8px] font-black uppercase text-slate-500 block mt-0.5">{profile.role}</span>
                    </button>
                  ))}
                </div>
              </div>

            </div>

            <div className="text-center pt-4 text-[9px] text-slate-400 border-t border-slate-100 mt-4">
              Disha Secure Gatekeeper. Access token logging active under HIPAA rules.
            </div>
          </div>

        </div>
      </div>
    );
  }

  // Logged-in Header Member details
  const activeStaffMember = STAFF_CREDENTIALS.find(p => p.role === activeRole) || STAFF_CREDENTIALS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 text-slate-700 animate-fadeIn" id="hms-cockpit-authenticated">
      
      {/* Session Header Status */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col md:flex-row justify-between items-center gap-4 shadow-3xs" id="hms-session-banner">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-blue-900 flex items-center justify-center text-white font-black text-lg">D</div>
          <div>
            <h2 className="text-sm font-black text-slate-900 tracking-tight flex flex-wrap items-center gap-2">
              Disha Ophthalmic EMR Cockpit
              <span className="text-[10px] text-slate-400 font-normal">| Change Live Dataset Role:</span>
              <select
                value={activeRole}
                onChange={(e) => {
                  const newRole = e.target.value as HMSRole;
                  setActiveRole(newRole);
                }}
                className="bg-emerald-50 border border-emerald-200 hover:border-emerald-300 rounded-lg text-[10px] py-1 px-2 font-extrabold text-emerald-800 focus:outline-none cursor-pointer transition-colors"
              >
                <option value="Admin">Admin (Full access)</option>
                <option value="Receptionist">Receptionist (Front Desk)</option>
                <option value="Doctor">Doctor (Clinical Consultant)</option>
                <option value="Optometrist">Optometrist (Diagnostics)</option>
                <option value="Nurse">Nurse (Pre-op Ward Support)</option>
                <option value="Pharmacist">Pharmacist (Medicines Catalog)</option>
                <option value="Optical Staff">Optical Staff (Fitting & Orders)</option>
                <option value="Patient">Patient (Self Portal)</option>
              </select>
            </h2>
            <p className="text-xs text-slate-400">
              User: <strong className="text-slate-700">{activeStaffMember.name}</strong> ({activeStaffMember.email}) • Mode: <strong className="text-slate-700">{activeStaffMember.desc}</strong>
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2.5">
          <button 
            onClick={() => { setIsLoggedIn(false); setOtpRequested(false); }}
            className="bg-red-50 hover:bg-red-100 text-red-700 font-extrabold text-xs px-3.5 py-2 rounded-xl flex items-center space-x-1 cursor-pointer transition-all border border-red-200/40"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Secure Logout</span>
          </button>
        </div>
      </div>

      {/* Main navigation menu for Dashboard */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3" id="hms-portal-nav">
        <button 
          onClick={() => setActiveTab('dashboard')}
          className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider flex items-center ${activeTab === 'dashboard' ? 'bg-blue-950 text-white shadow' : 'bg-slate-100 hover:bg-slate-200 text-slate-600'}`}
        >
          <BarChart4 className="w-4 h-4 mr-2" />
          {activeRole === 'Admin' ? '5. Admin Dashboard' : `${activeRole} Dashboard`}
        </button>
        <button 
          onClick={() => setActiveTab('journey')}
          className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider flex items-center ${activeTab === 'journey' ? 'bg-blue-950 text-white shadow' : 'bg-slate-100 hover:bg-slate-200 text-slate-600'}`}
        >
          <Activity className="w-4 h-4 mr-2" />
          4. Interactive Patient Journey
        </button>
        <button 
          onClick={() => setActiveTab('crud')}
          className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider flex items-center ${activeTab === 'crud' ? 'bg-blue-950 text-white shadow' : 'bg-slate-100 hover:bg-slate-200 text-slate-600'}`}
        >
          <ClipboardCheck className="w-4 h-4 mr-2" />
          Live CRUD Operations Master
        </button>
        <button 
          onClick={() => setActiveTab('nav')}
          className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider flex items-center ${activeTab === 'nav' ? 'bg-blue-950 text-white shadow' : 'bg-slate-100 hover:bg-slate-200 text-slate-600'}`}
        >
          <Info className="w-4 h-4 mr-2" />
          6. Navigation Structure Map
        </button>
      </div>

      {/* TAB 1: ADMIN DASHBOARD METRICS */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6 animate-fadeIn" id="dashboard-analytics-view">
          
          {/* Active Role notice banner */}
          <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-2xl flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-indigo-600 text-white rounded-xl">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-black text-indigo-950 uppercase tracking-wider flex items-center gap-1.5">
                  <span>Active Role View: {activeRole}</span>
                </h4>
                <p className="text-[11px] text-indigo-900/70">
                  {activeRole === 'Admin' 
                    ? 'Displaying global clinic operations EMR metrics and real-time hospital cashflows.' 
                    : `Showing dynamic staff metrics and specialized clinical records filtered specifically for ${activeRole}.`}
                </p>
              </div>
            </div>
            <span className="text-[9px] bg-indigo-200/50 text-indigo-800 font-extrabold px-2.5 py-1 rounded-lg uppercase tracking-wider">
              {activeRole} Dataset Active
            </span>
          </div>

          {/* Main required metrics dynamically rendered based on the selected role */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {getMetricsForRole(activeRole).map((metric, i) => {
              const MetricIcon = metric.icon;
              return (
                <div key={i} className="bg-white border border-slate-200 p-5 rounded-2xl shadow-3xs flex items-center justify-between hover:border-slate-300 transition-colors">
                  <div className="space-y-1">
                    <span className="text-3xs uppercase text-slate-400 font-extrabold block tracking-wider">{metric.title}</span>
                    <p className="text-2xl font-black text-slate-900 tracking-tight">{metric.value}</p>
                    <div className={`flex flex-wrap items-center gap-1.5 text-[10px] font-bold ${
                      metric.changeType === 'emerald' ? 'text-emerald-600' :
                      metric.changeType === 'red' ? 'text-red-600' :
                      metric.changeType === 'amber' ? 'text-amber-600' : 'text-indigo-600'
                    }`}>
                      <span>{metric.desc}</span>
                      <span className="opacity-40">•</span>
                      <span>{metric.change}</span>
                    </div>
                  </div>
                  <MetricIcon className="w-10 h-10 text-slate-400 opacity-25 shrink-0" />
                </div>
              );
            })}
          </div>

          {/* Dynamic SVG Analytics Graphs */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            <div className="bg-white border border-slate-200 p-5 rounded-2xl space-y-4 shadow-3xs">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-black text-slate-900 text-sm">Hourly OPD Load Progression</h4>
                  <p className="text-3xs text-slate-400">Live tracker monitoring outpatient flow volumes across 8 branches.</p>
                </div>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">REALTIME</span>
              </div>
              <div className="w-full h-44 bg-slate-50 border border-slate-100 rounded-xl p-3 flex flex-col justify-end">
                <svg className="w-full h-32" viewBox="0 0 500 100" preserveAspectRatio="none">
                  {/* Grid background */}
                  <line x1="0" y1="20" x2="500" y2="20" stroke="#f1f5f9" strokeWidth="1" />
                  <line x1="0" y1="50" x2="500" y2="50" stroke="#f1f5f9" strokeWidth="1" />
                  <line x1="0" y1="80" x2="500" y2="80" stroke="#f1f5f9" strokeWidth="1" />
                  {/* Smooth curved chart line */}
                  <path 
                    d="M 10 90 Q 70 20 130 60 T 250 15 T 370 80 T 490 30" 
                    fill="none" 
                    stroke="#1e3a8a" 
                    strokeWidth="3" 
                  />
                  <path 
                    d="M 10 90 Q 70 20 130 60 T 250 15 T 370 80 T 490 30 L 490 100 L 10 100 Z" 
                    fill="url(#blue-gradient)" 
                    opacity="0.1" 
                  />
                  <defs>
                    <linearGradient id="blue-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#1e3a8a" />
                      <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="flex justify-between text-[9px] text-slate-450 pt-2 font-bold uppercase">
                  <span>08:00 AM</span>
                  <span>11:00 AM (Peak)</span>
                  <span>02:00 PM</span>
                  <span>05:00 PM</span>
                  <span>08:00 PM</span>
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 p-5 rounded-2xl space-y-4 shadow-3xs">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-black text-slate-900 text-sm">Ophthalmic Disease Analytics Classification</h4>
                  <p className="text-3xs text-slate-400">Primary diagnoses distribution tracked under international ICD-11 guidelines.</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 items-center">
                <div className="flex justify-center">
                  <svg className="w-28 h-28 transform -rotate-90" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#f1f5f9" strokeWidth="4" />
                    {/* Cataract 45% */}
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#1e3a8a" strokeWidth="4" strokeDasharray="45 55" strokeDashoffset="0" />
                    {/* Glaucoma 20% */}
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#10b981" strokeWidth="4" strokeDasharray="20 80" strokeDashoffset="-45" />
                    {/* Refraction 25% */}
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#6366f1" strokeWidth="4" strokeDasharray="25 75" strokeDashoffset="-65" />
                    {/* Retina 10% */}
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#f43f5e" strokeWidth="4" strokeDasharray="10 90" strokeDashoffset="-90" />
                  </svg>
                </div>
                <div className="space-y-1.5 text-3xs font-black uppercase text-slate-600">
                  <div className="flex items-center"><span className="w-2.5 h-2.5 bg-blue-900 rounded-sm mr-1.5"></span> Cataract (45%)</div>
                  <div className="flex items-center"><span className="w-2.5 h-2.5 bg-indigo-500 rounded-sm mr-1.5"></span> Myopia/Refractive (25%)</div>
                  <div className="flex items-center"><span className="w-2.5 h-2.5 bg-emerald-500 rounded-sm mr-1.5"></span> Glaucoma (20%)</div>
                  <div className="flex items-center"><span className="w-2.5 h-2.5 bg-rose-500 rounded-sm mr-1.5"></span> Retinal Scan (10%)</div>
                </div>
              </div>
            </div>

          </div>

          {/* Quick-Audit Log System */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-3xs space-y-3">
            <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center">
              <ShieldCheck className="w-4 h-4 mr-1 text-emerald-600" />
              Central System Audit Trail (HIPAA Security Compliant)
            </h4>
            <div className="max-h-40 overflow-y-auto space-y-2 pr-2">
              {auditLogs.slice(-5).map((log, i) => (
                <div key={i} className="text-3xs bg-slate-50 p-2 rounded-lg border border-slate-100 flex justify-between items-center">
                  <div>
                    <span className="font-mono text-slate-450 mr-2">[{log.timestamp}]</span>
                    <strong className="text-slate-900">{log.user}</strong>: <span className="text-slate-600">{log.action}</span>
                  </div>
                  <span className="bg-indigo-100 text-indigo-800 px-1.5 rounded text-[8px] font-bold uppercase">{log.role}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: INTERACTIVE PATIENT JOURNEY WORKFLOW */}
      {activeTab === 'journey' && (
        <div className="space-y-6 animate-fadeIn" id="patient-journey-simulation-vault">
          
          <div className="bg-gradient-to-r from-blue-950 via-slate-950 to-indigo-950 text-white p-6 rounded-3xl space-y-2 border border-blue-900/30 shadow-lg">
            <h3 className="text-base font-black flex items-center">
              <Sparkles className="w-5 h-5 mr-2 text-indigo-400" />
              Ophthalmic Clinical Journey Simulator
            </h3>
            <p className="text-xs text-indigo-200/80 max-w-2xl">
              Interact with the 10 core clinical steps of the Eye Hospital Patient Journey. Clicking any step executes active EMR logging, dispatches simulated SMS warnings, and populates live billing records!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Step Selection List */}
            <div className="lg:col-span-4 space-y-2 bg-white p-4 border border-slate-200 rounded-3xl shadow-3xs max-h-[600px] overflow-y-auto">
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2 mb-3">10 Step-by-Step Milestones</h4>
              {[
                { step: 1, title: 'Patient Books Appointment', desc: 'Symptom matching & token allocation', role: 'Patient' },
                { step: 2, title: 'Reception Check-In', desc: 'OPD slip printed & queue boarding', role: 'Receptionist' },
                { step: 3, title: 'Vision Testing (Optometrist)', desc: 'Visual Acuity, Eye Power & IOP', role: 'Optometrist' },
                { step: 4, title: 'Doctor Consultation', desc: 'EMR diagnostics & medical advice', role: 'Doctor' },
                { step: 5, title: 'Diagnostics (OCT Scan)', desc: 'Fundus screening & topography', role: 'Lab Technician' },
                { step: 6, title: 'Surgery Workflow', desc: 'Cataract OT / Implant reservation', role: 'OT Staff' },
                { step: 7, title: 'Pharmacy Dispensing', desc: 'Digital barcode inventory match', role: 'Pharmacist' },
                { step: 8, title: 'Optical Store Prescription', desc: 'Custom frame & lens modeling', role: 'Optical Staff' },
                { step: 9, title: 'Billing & Cashier checkout', desc: 'OPD, Star TPA Insurance split', role: 'Cashier' },
                { step: 10, title: 'Patient Portal', desc: 'Download PDF report & secure check', role: 'Patient' }
              ].map((item) => (
                <button 
                  key={item.step}
                  onClick={() => runJourneySimulation(item.step)}
                  className={`w-full p-2.5 rounded-2xl border text-left cursor-pointer transition-all flex items-start space-x-3 ${
                    journeyStep === item.step 
                      ? 'bg-blue-900 border-blue-900 text-white shadow' 
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-800'
                  }`}
                >
                  <span className={`w-6 h-6 rounded-lg font-black text-2xs flex items-center justify-center shrink-0 ${
                    journeyStep === item.step ? 'bg-white text-blue-900' : 'bg-slate-200 text-slate-700'
                  }`}>
                    {item.step}
                  </span>
                  <div className="truncate text-left">
                    <p className="font-bold text-xs truncate">{item.title}</p>
                    <p className={`text-[9px] truncate ${journeyStep === item.step ? 'text-blue-100' : 'text-slate-400'}`}>
                      {item.desc} ({item.role})
                    </p>
                  </div>
                </button>
              ))}
            </div>

            {/* Simulated Live Console and Screen Output */}
            <div className="lg:col-span-8 bg-slate-900 text-slate-100 rounded-3xl p-6 border border-slate-800 shadow-xl space-y-6 flex flex-col justify-between h-[600px] relative overflow-hidden">
              <div className="absolute top-0 right-0 p-3">
                <span className="bg-red-600 text-white font-extrabold text-[8px] px-2 py-0.5 rounded uppercase animate-pulse">
                  ● ACTIVE SIMULATOR CONSOLE
                </span>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-2 border-b border-slate-800 pb-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
                  <span className="font-mono text-3xs text-emerald-400 tracking-wider">GATEWAY-PING: ACTIVE CONNECTION</span>
                </div>

                <div className="space-y-2 bg-slate-950 p-4 rounded-xl border border-slate-800">
                  <span className="text-[9px] text-indigo-400 font-extrabold uppercase">Console Log Output:</span>
                  <p className="font-mono text-xs text-white leading-relaxed whitespace-pre-wrap">{journeyLog}</p>
                </div>
              </div>

              {/* Graphic Simulator visualization */}
              <div className="bg-slate-950 rounded-2xl p-4 border border-slate-800 text-3xs space-y-3">
                <div className="flex justify-between text-[10px] font-bold text-slate-400 border-b border-slate-800 pb-2">
                  <span>DISHA CLINICAL TELEMETRY PATH</span>
                  <span>STEP {journeyStep} of 10</span>
                </div>
                <div className="flex justify-between items-center relative py-4 px-2">
                  <div className="absolute left-0 right-0 h-0.5 bg-slate-800 top-1/2 -translate-y-1/2"></div>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                    <div 
                      key={num} 
                      className={`w-6 h-6 rounded-full flex items-center justify-center font-bold z-10 transition-all ${
                        num === journeyStep 
                          ? 'bg-emerald-500 text-white ring-4 ring-emerald-500/20 scale-125' 
                          : num < journeyStep 
                            ? 'bg-blue-900 text-blue-100' 
                            : 'bg-slate-800 text-slate-450'
                      }`}
                    >
                      {num}
                    </div>
                  ))}
                </div>
              </div>

              {/* Instant action helpers to trigger consecutive steps */}
              <div className="flex justify-between items-center border-t border-slate-800 pt-4">
                <span className="text-3xs text-slate-400">Clicking triggers clinical database insertion scripts.</span>
                <button 
                  onClick={() => runJourneySimulation(journeyStep < 10 ? journeyStep + 1 : 1)}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-4 py-2 rounded-xl cursor-pointer flex items-center"
                >
                  Next Simulation Step
                  <ChevronRight className="w-4 h-4 ml-1" />
                </button>
              </div>

            </div>

          </div>

        </div>
      )}

      {/* TAB 3: COMPLETE MASTER CRUD OPERATIONS (ADD, EDIT, DELETE) */}
      {activeTab === 'crud' && (
        <div className="space-y-6 animate-fadeIn" id="hms-crud-master-suite">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h3 className="text-base font-black text-slate-900">Hospital Database CRUD Manager</h3>
              <p className="text-xs text-slate-400">Perform complete Create, Read, Update, and Delete actions on live hospital data structures.</p>
            </div>
            
            <button 
              onClick={handleOpenAddForm}
              className="px-4 py-2 bg-blue-950 hover:bg-blue-900 text-white font-bold rounded-xl text-xs uppercase tracking-wider flex items-center transition-all cursor-pointer shadow animate-bounce"
            >
              <Plus className="w-4 h-4 mr-1" />
              Add New Record
            </button>
          </div>

          {/* Dataset selectors */}
          <div className="flex flex-wrap gap-1 bg-slate-150 p-1 rounded-2xl border border-slate-200">
            {[
              { id: 'patients', label: 'Patient Registry' },
              { id: 'doctors', label: 'Doctor Registry' },
              { id: 'records', label: 'Clinical EMR Logs' },
              { id: 'billing', label: 'OPD & Optical Invoices' },
              { id: 'opticalProducts', label: 'Optical Store Catalog' },
              { id: 'opticalOrders', label: 'Optical Orders' },
              { id: 'appointments', label: 'OPD Appointments' },
              { id: 'pharmacy', label: 'Pharmacy Stock' },
              { id: 'surgery', label: 'OT Surgery Planner' },
              { id: 'diagnostics', label: 'Diagnostics Lab' },
              { id: 'blogs', label: 'Blog Manager' }
            ]
            .filter(tab => getTabsForRole(activeRole).includes(tab.id))
            .map(tab => (
              <button
                key={tab.id}
                onClick={() => { setSelectedCrudTab(tab.id as any); setSearchQuery(''); }}
                className={`px-3 py-1.5 rounded-xl text-3xs font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                  selectedCrudTab === tab.id ? 'bg-blue-950 text-white shadow-md' : 'text-slate-600 hover:bg-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
            <input 
              type="text"
              placeholder={`Search ${selectedCrudTab} records by patient name / ID / parameter...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-blue-900 text-slate-850 font-semibold"
            />
          </div>

          {/* Table displaying lists */}
          <div className="bg-white border rounded-2xl overflow-hidden shadow-3xs border-slate-200">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-700">
                <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider text-[10px] font-black border-b border-slate-200">
                  <tr>
                    <th className="p-3">Reference / ID</th>
                    <th className="p-3">Primary Target</th>
                    <th className="p-3">Main Parameters</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {getCrudDataList()
                    ?.filter((item: any) => {
                      const searchStr = (item.patientName || item.name || item.id || item.patientEmail || '').toLowerCase();
                      return searchStr.includes(searchQuery.toLowerCase());
                    })
                    .map((item: any, idx: number) => {
                      // Extract safe visual variables based on dynamic tab schemas
                      let idVal = item.id || `T-${idx + 101}`;
                      let nameVal = item.patientName || item.name || 'Anonymous';
                      let paramVal = '';
                      let statusVal = item.status || item.deliveryStatus || 'Active';

                      if (selectedCrudTab === 'appointments') {
                        paramVal = `Dr. ${item.doctorName} • ${item.date} • ${item.timeSlot} • Symptoms: ${item.symptoms || 'General Eye Care'}`;
                      } else if (selectedCrudTab === 'patients') {
                        paramVal = `Mobile: ${item.patientMobile} • Email: ${item.patientEmail} • DOB: ${item.dob}`;
                        statusVal = 'Active';
                      } else if (selectedCrudTab === 'doctors') {
                        idVal = item.id;
                        nameVal = item.name;
                        paramVal = `Specialty: ${item.specialization} • Degree: ${item.qualification} • Exp: ${item.experience} yrs`;
                        statusVal = 'Active';
                      } else if (selectedCrudTab === 'records') {
                        nameVal = `${item.patientName} (${item.type})`;
                        paramVal = `Title: ${item.title} • Date: ${item.date} • Details: ${item.notes}`;
                        statusVal = item.status || 'Finalized';
                      } else if (selectedCrudTab === 'billing') {
                        paramVal = `Date: ${item.date} • Mode: ${item.paymentMode} • Total: ₹${item.total || item.amount || 0}`;
                      } else if (selectedCrudTab === 'opticalProducts') {
                        nameVal = item.name;
                        paramVal = `Brand: ${item.brand} • Category: ${item.category} • Price: ₹${item.price}`;
                        statusVal = item.stock <= 0 ? 'Out of Stock' : `Stock: ${item.stock}`;
                      } else if (selectedCrudTab === 'opticalOrders') {
                        paramVal = `Product: ${item.productName} • Lens: ${item.lensType} • Price: ₹${item.amount}`;
                      } else if (selectedCrudTab === 'pharmacy') {
                        paramVal = `Batch: ${item.batch} • Price: ₹${item.price} • Stock: ${item.stock} units`;
                        statusVal = item.stock <= 20 ? 'Low Stock' : 'Active';
                      } else if (selectedCrudTab === 'surgery') {
                        paramVal = `${item.surgeryType} • OT Date: ${item.otDate} • Lead Surgeon: ${item.surgeonName}`;
                      } else if (selectedCrudTab === 'diagnostics') {
                        paramVal = `Test: ${item.testName} • Finding: ${item.result} • Date: ${item.date}`;
                        statusVal = 'Completed';
                      } else if (selectedCrudTab === 'blogs') {
                        idVal = item.id;
                        nameVal = item.title;
                        paramVal = `Author: ${item.author} • Category: ${item.category} • Read: ${item.readTime}`;
                        statusVal = 'Published';
                      }

                      return (
                        <tr key={idVal} className="hover:bg-slate-50/80 transition-colors">
                          <td className="p-3 font-mono font-bold text-slate-500 text-3xs select-all">{idVal}</td>
                          <td className="p-3 font-bold text-slate-900">{nameVal}</td>
                          <td className="p-3 text-slate-600 max-w-xs sm:max-w-md truncate">{paramVal}</td>
                          <td className="p-3">
                            <span className={`px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-wider ${
                              ['Completed', 'Delivered', 'Paid', 'Active'].includes(statusVal) || statusVal.startsWith('Stock:') ? 'bg-emerald-100 text-emerald-800' :
                              ['Low Stock', 'Cancelled', 'Unpaid', 'Out of Stock'].includes(statusVal) ? 'bg-red-100 text-red-800' :
                              'bg-indigo-100 text-indigo-800'
                            }`}>
                              {statusVal}
                            </span>
                          </td>
                          <td className="p-3 text-right space-x-1.5 whitespace-nowrap">
                            <button 
                              onClick={() => handleOpenEditForm(item)}
                              className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg cursor-pointer inline-flex items-center"
                              title="Edit record"
                            >
                              <Edit className="w-3.5 h-3.5" />
                            </button>
                            <button 
                              onClick={() => handleDeleteCrudItem(idVal)}
                              className="p-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg cursor-pointer inline-flex items-center"
                              title="Delete record"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  {getCrudDataList()?.filter((item: any) => {
                    const searchStr = (item.patientName || item.name || item.id || item.patientEmail || '').toLowerCase();
                    return searchStr.includes(searchQuery.toLowerCase());
                  }).length === 0 && (
                    <tr>
                      <td colSpan={5} className="p-8 text-center text-slate-400 font-medium">
                        No matching clinical database records found in current tab.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* DYNAMIC CRUD MODEL FORM (CREATE / UPDATE) */}
          {isCrudModalOpen && (
            <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-3xs z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-3xl p-6 w-full max-w-md border border-slate-200 shadow-xl max-h-[90vh] overflow-y-auto space-y-4">
                
                <div className="flex justify-between items-center border-b pb-3">
                  <h4 className="text-xs font-black uppercase text-blue-950 flex items-center tracking-wider">
                    <Plus className="w-4 h-4 mr-2 text-indigo-600" />
                    {editingItem ? 'Edit Existing Record' : 'Create New Record'}: {selectedCrudTab}
                  </h4>
                  <button onClick={() => setIsCrudModalOpen(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleSaveCrudItem} className="space-y-3.5">
                  
                  {selectedCrudTab === 'appointments' && (
                    <>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Patient Full Name</label>
                        <input type="text" required value={crudFormData.patientName || ''} onChange={e => setCrudFormData({...crudFormData, patientName: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:bg-white focus:ring-1 focus:ring-blue-950" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Mobile Number</label>
                        <input type="text" required placeholder="+91" value={crudFormData.mobileNumber || ''} onChange={e => setCrudFormData({...crudFormData, mobileNumber: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:bg-white focus:ring-1 focus:ring-blue-950" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Email Address</label>
                        <input type="email" value={crudFormData.email || ''} onChange={e => setCrudFormData({...crudFormData, email: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:bg-white" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Ophthalmologist Specialist</label>
                        <select required value={crudFormData.doctorName || ''} onChange={e => {
                          const doc = doctors.find(d => d.name === e.target.value);
                          setCrudFormData({...crudFormData, doctorName: e.target.value, doctorId: doc?.id || 'doc-1'});
                        }} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold">
                          <option value="">Select Doctor...</option>
                          {doctors.map(d => (
                            <option key={d.id} value={d.name}>{d.name} ({d.specialization})</option>
                          ))}
                        </select>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">OPD Date</label>
                          <input type="date" required value={crudFormData.date || ''} onChange={e => setCrudFormData({...crudFormData, date: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                        </div>
                        <div>
                          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Time Slot</label>
                          <input type="text" placeholder="10:00 - 10:30 AM" value={crudFormData.timeSlot || ''} onChange={e => setCrudFormData({...crudFormData, timeSlot: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Primary Symptoms</label>
                        <input type="text" placeholder="e.g., blurry vision in left eye" value={crudFormData.symptoms || ''} onChange={e => setCrudFormData({...crudFormData, symptoms: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                      </div>
                    </>
                  )}

                  {selectedCrudTab === 'patients' && (
                    <>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Patient Full Name</label>
                        <input type="text" required value={crudFormData.patientName || ''} onChange={e => setCrudFormData({...crudFormData, patientName: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Email Address (Unique ID)</label>
                        <input type="email" required value={crudFormData.patientEmail || ''} onChange={e => setCrudFormData({...crudFormData, patientEmail: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Mobile Number</label>
                        <input type="text" required value={crudFormData.patientMobile || ''} onChange={e => setCrudFormData({...crudFormData, patientMobile: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Date of Birth</label>
                          <input type="date" required value={crudFormData.dob || ''} onChange={e => setCrudFormData({...crudFormData, dob: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                        </div>
                        <div>
                          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Gender</label>
                          <select value={crudFormData.gender || 'Male'} onChange={e => setCrudFormData({...crudFormData, gender: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold">
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Ocular History / Systemic</label>
                        <input type="text" placeholder="e.g. Type II Diabetes, Hypertension" value={crudFormData.medicalHistory || ''} onChange={e => setCrudFormData({...crudFormData, medicalHistory: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Allergies</label>
                        <input type="text" placeholder="e.g. Sulfa drugs, Atropine drops" value={crudFormData.allergies || ''} onChange={e => setCrudFormData({...crudFormData, allergies: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                      </div>
                    </>
                  )}

                  {selectedCrudTab === 'doctors' && (
                    <>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Doctor Name</label>
                        <input type="text" required value={crudFormData.name || ''} onChange={e => setCrudFormData({...crudFormData, name: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Ophthalmic Specialization</label>
                        <select required value={crudFormData.specialization || ''} onChange={e => setCrudFormData({...crudFormData, specialization: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold">
                          <option value="">Select Specialty...</option>
                          <option value="Cataract &amp; Refractive Surgery">Cataract &amp; Refractive Surgery</option>
                          <option value="Glaucoma Service">Glaucoma Service</option>
                          <option value="Vitreo-Retinal Diseases">Vitreo-Retinal Diseases</option>
                          <option value="Cornea &amp; External Ocular Disease">Cornea &amp; External Ocular Disease</option>
                          <option value="Pediatric Ophthalmology">Pediatric Ophthalmology</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Qualification Degrees</label>
                        <input type="text" required placeholder="MBBS, MS (Ophth), FRCS" value={crudFormData.qualification || ''} onChange={e => setCrudFormData({...crudFormData, qualification: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Experience (Years)</label>
                          <input type="number" required value={crudFormData.experience || ''} onChange={e => setCrudFormData({...crudFormData, experience: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                        </div>
                        <div>
                          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Ophthalmic Branch</label>
                          <select value={crudFormData.branchId || 'br-1'} onChange={e => setCrudFormData({...crudFormData, branchId: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold">
                            {branches.map(b => (
                              <option key={b.id} value={b.id}>{b.name}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Availability Slots (Comma separated)</label>
                        <input type="text" placeholder="Mon-Fri 9:00 AM - 1:00 PM" value={crudFormData.availability || ''} onChange={e => setCrudFormData({...crudFormData, availability: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                      </div>
                    </>
                  )}

                  {selectedCrudTab === 'records' && (
                    <>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Link Patient Account</label>
                        <select required disabled={!!editingItem} value={crudFormData.patientEmail || ''} onChange={e => {
                          const patient = medicalRecords.find(p => p.patientEmail === e.target.value);
                          setCrudFormData({...crudFormData, patientEmail: e.target.value, patientName: patient?.patientName || ''});
                        }} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold">
                          <option value="">Choose Patient...</option>
                          {medicalRecords.map(p => (
                            <option key={p.id} value={p.patientEmail}>{p.patientName} ({p.patientEmail})</option>
                          ))}
                        </select>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Clinical Record Type</label>
                          <select required disabled={!!editingItem} value={crudFormData.type || 'Diagnosis'} onChange={e => setCrudFormData({...crudFormData, type: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold">
                            <option value="Diagnosis">Diagnosis</option>
                            <option value="Prescription">Prescription</option>
                            <option value="Lab Report">Lab Report</option>
                            <option value="Surgery">Surgery Report</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Consultant In Charge</label>
                          <select value={crudFormData.doctorName || ''} onChange={e => setCrudFormData({...crudFormData, doctorName: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold">
                            <option value="">Select Doctor...</option>
                            {doctors.map(d => (
                              <option key={d.id} value={d.name}>{d.name}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Diagnostic Title / Procedure Name</label>
                        <input type="text" placeholder="e.g. Nuclear Sclerosis Cataract Grade II" required value={crudFormData.title || ''} onChange={e => setCrudFormData({...crudFormData, title: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Ophthalmic Findings / Medicine Details / Results</label>
                        <textarea required placeholder="Specify symptoms, visual field sensitivity, lens parameters or medication details..." value={crudFormData.notes || ''} onChange={e => setCrudFormData({...crudFormData, notes: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" rows={3}></textarea>
                      </div>
                      {crudFormData.type === 'Surgery' && (
                        <div>
                          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Surgery Status</label>
                          <select value={crudFormData.status || 'Scheduled'} onChange={e => setCrudFormData({...crudFormData, status: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold">
                            <option value="Scheduled">Scheduled</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                          </select>
                        </div>
                      )}
                    </>
                  )}

                  {selectedCrudTab === 'billing' && (
                    <>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Patient Full Name</label>
                        <input type="text" required value={crudFormData.patientName || ''} onChange={e => setCrudFormData({...crudFormData, patientName: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Patient Email</label>
                        <input type="email" value={crudFormData.patientEmail || ''} onChange={e => setCrudFormData({...crudFormData, patientEmail: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Ophthalmic Service Description</label>
                        <input type="text" placeholder="e.g. OPD Refraction and OCT Screening" required value={crudFormData.itemDescription || ''} onChange={e => setCrudFormData({...crudFormData, itemDescription: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Amount Charged (₹)</label>
                          <input type="number" required value={crudFormData.amount || ''} onChange={e => setCrudFormData({...crudFormData, amount: Number(e.target.value)})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                        </div>
                        <div>
                          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Payment Mode</label>
                          <select value={crudFormData.paymentMode || 'UPI'} onChange={e => setCrudFormData({...crudFormData, paymentMode: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold">
                            <option value="UPI">UPI (GPay / PhonePe)</option>
                            <option value="Cash">Cash Counter</option>
                            <option value="Card">Visa / MasterCard</option>
                            <option value="Insurance">TPA Cashless Pre-Auth</option>
                          </select>
                        </div>
                      </div>
                      {editingItem && (
                        <div>
                          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Invoice Payment Status</label>
                          <select value={crudFormData.status || 'Unpaid'} onChange={e => setCrudFormData({...crudFormData, status: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold">
                            <option value="Paid">Paid (Finalized)</option>
                            <option value="Unpaid">Unpaid / Pending</option>
                            <option value="Refunded">Refunded / Cancelled</option>
                          </select>
                        </div>
                      )}
                    </>
                  )}

                  {selectedCrudTab === 'opticalProducts' && (
                    <>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Eyewear Product Name</label>
                        <input type="text" required placeholder="e.g. Aviator Classic Blue-Cut" value={crudFormData.name || ''} onChange={e => setCrudFormData({...crudFormData, name: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Brand Name</label>
                        <input type="text" required placeholder="e.g. Ray-Ban, Oakley" value={crudFormData.brand || ''} onChange={e => setCrudFormData({...crudFormData, brand: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Category Classification</label>
                        <select value={crudFormData.category || 'Frames'} onChange={e => setCrudFormData({...crudFormData, category: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold">
                          <option value="Frames">Spectacle Frames</option>
                          <option value="Sunglasses">UV Sunglasses</option>
                          <option value="Lenses">Ophthalmic Lenses (Progressive / Single)</option>
                          <option value="Contact Lenses">Contact Lenses &amp; Solutions</option>
                        </select>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Price (₹)</label>
                          <input type="number" required value={crudFormData.price || ''} onChange={e => setCrudFormData({...crudFormData, price: Number(e.target.value)})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                        </div>
                        <div>
                          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Stock Amount</label>
                          <input type="number" required value={crudFormData.stock || ''} onChange={e => setCrudFormData({...crudFormData, stock: Number(e.target.value)})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Product Specifications</label>
                        <textarea placeholder="Specify material, frame width, nose pad style, lens indexing..." value={crudFormData.description || ''} onChange={e => setCrudFormData({...crudFormData, description: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" rows={2}></textarea>
                      </div>
                    </>
                  )}

                  {selectedCrudTab === 'opticalOrders' && (
                    <>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Patient Name</label>
                        <input type="text" required value={crudFormData.patientName || ''} onChange={e => setCrudFormData({...crudFormData, patientName: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Frame Model Brand</label>
                        <input type="text" required value={crudFormData.productName || ''} onChange={e => setCrudFormData({...crudFormData, productName: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Ophthalmic Lens Type</label>
                        <input type="text" placeholder="e.g. Progressive Blue-Cut 1.6" value={crudFormData.lensType || ''} onChange={e => setCrudFormData({...crudFormData, lensType: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Total Amount (₹)</label>
                        <input type="number" required value={crudFormData.amount || ''} onChange={e => setCrudFormData({...crudFormData, amount: Number(e.target.value)})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Delivery Status</label>
                        <select value={crudFormData.deliveryStatus || 'In Progress'} onChange={e => setCrudFormData({...crudFormData, deliveryStatus: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold">
                          <option value="In Progress">In Progress (Lab Assembly)</option>
                          <option value="Ready">Ready for Collection</option>
                          <option value="Delivered">Delivered &amp; Fitted</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </div>
                    </>
                  )}

                  {selectedCrudTab === 'pharmacy' && (
                    <>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Medicine Brand / Name</label>
                        <input type="text" required value={crudFormData.name || ''} onChange={e => setCrudFormData({...crudFormData, name: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Batch Code</label>
                        <input type="text" required value={crudFormData.batch || ''} onChange={e => setCrudFormData({...crudFormData, batch: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        <div>
                          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Stock</label>
                          <input type="number" required value={crudFormData.stock || ''} onChange={e => setCrudFormData({...crudFormData, stock: Number(e.target.value)})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                        </div>
                        <div>
                          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Price (₹)</label>
                          <input type="number" required value={crudFormData.price || ''} onChange={e => setCrudFormData({...crudFormData, price: Number(e.target.value)})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                        </div>
                        <div>
                          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Expiry</label>
                          <input type="date" required value={crudFormData.expiry || ''} onChange={e => setCrudFormData({...crudFormData, expiry: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                        </div>
                      </div>
                    </>
                  )}

                  {selectedCrudTab === 'surgery' && (
                    <>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Patient Name</label>
                        <input type="text" required value={crudFormData.patientName || ''} onChange={e => setCrudFormData({...crudFormData, patientName: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Ocular Surgery Classification</label>
                        <input type="text" required placeholder="e.g. Cataract Phaco + IOL" value={crudFormData.surgeryType || ''} onChange={e => setCrudFormData({...crudFormData, surgeryType: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Surgeon In Charge</label>
                        <input type="text" required value={crudFormData.surgeonName || ''} onChange={e => setCrudFormData({...crudFormData, surgeonName: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">OT Date Scheduled</label>
                          <input type="date" required value={crudFormData.otDate || ''} onChange={e => setCrudFormData({...crudFormData, otDate: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                        </div>
                        <div>
                          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Status</label>
                          <select value={crudFormData.status || 'Scheduled'} onChange={e => setCrudFormData({...crudFormData, status: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold">
                            <option value="Scheduled">Scheduled</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                            <option value="Post-Op Recovery">Post-Op Recovery</option>
                          </select>
                        </div>
                      </div>
                    </>
                  )}

                  {selectedCrudTab === 'diagnostics' && (
                    <>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Patient Name</label>
                        <input type="text" required value={crudFormData.patientName || ''} onChange={e => setCrudFormData({...crudFormData, patientName: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Diagnostic Test Name</label>
                        <input type="text" required placeholder="e.g. OCT Macula scan" value={crudFormData.testName || ''} onChange={e => setCrudFormData({...crudFormData, testName: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Findings &amp; Results</label>
                        <textarea required placeholder="Specify intraocular pressure, corneal thickness, macular edema notes..." value={crudFormData.result || ''} onChange={e => setCrudFormData({...crudFormData, result: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" rows={3}></textarea>
                      </div>
                    </>
                  )}

                  {selectedCrudTab === 'blogs' && (
                    <>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Article Title</label>
                        <input type="text" required placeholder="e.g. 5 Tips to Prevent Eye Strain" value={crudFormData.title || ''} onChange={e => setCrudFormData({...crudFormData, title: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Category</label>
                        <select required value={crudFormData.category || 'Eye Care Tips'} onChange={e => setCrudFormData({...crudFormData, category: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold">
                          <option value="Eye Care Tips">Eye Care Tips</option>
                          <option value="Hospital News">Hospital News</option>
                          <option value="Awareness Programs">Awareness Programs</option>
                        </select>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Author Name</label>
                          <input type="text" required placeholder="Dr. Samar K. Basak" value={crudFormData.author || ''} onChange={e => setCrudFormData({...crudFormData, author: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                        </div>
                        <div>
                          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Read Time</label>
                          <input type="text" required placeholder="e.g. 5 min read" value={crudFormData.readTime || ''} onChange={e => setCrudFormData({...crudFormData, readTime: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Cover Image URL</label>
                        <input type="text" placeholder="https://images.unsplash.com/photo-..." value={crudFormData.image || ''} onChange={e => setCrudFormData({...crudFormData, image: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Summary</label>
                        <input type="text" required placeholder="A short, catchy description for the cards..." value={crudFormData.summary || ''} onChange={e => setCrudFormData({...crudFormData, summary: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Full Article Content</label>
                        <textarea required placeholder="Write the complete blog article details here..." value={crudFormData.content || ''} onChange={e => setCrudFormData({...crudFormData, content: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" rows={5}></textarea>
                      </div>
                    </>
                  )}

                  <div className="flex space-x-2 pt-4 border-t border-slate-100">
                    <button type="button" onClick={() => setIsCrudModalOpen(false)} className="flex-1 py-2.5 border border-slate-200 rounded-xl text-xs font-bold hover:bg-slate-50 text-slate-500 cursor-pointer transition-all">Cancel</button>
                    <button type="submit" className="flex-1 py-2.5 bg-blue-950 text-white rounded-xl text-xs font-bold hover:bg-slate-900 cursor-pointer transition-all shadow-md shadow-blue-950/10">Save Clinical Record</button>
                  </div>

                </form>

              </div>
            </div>
          )}

        </div>
      )}

      {/* TAB 4: WEBSITE NAVIGATION STRUCTURE */}
      {activeTab === 'nav' && (
        <div className="space-y-6 animate-fadeIn text-slate-750" id="hms-navigation-blueprint-view">
          
          <div className="bg-white border rounded-3xl p-6 space-y-6 shadow-3xs">
            <div>
              <h3 className="text-base font-black text-slate-900">Eye Hospital HMS System Navigation Structure Blueprint</h3>
              <p className="text-xs text-slate-400">Hierarchical visual design of the portal and website routing.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Public Website Side */}
              <div className="bg-slate-50 border p-5 rounded-2xl space-y-4">
                <span className="bg-indigo-100 text-indigo-800 text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider">Public Access Website Menu</span>
                <ul className="space-y-2.5 text-xs">
                  <li className="flex items-center space-x-2"><span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span> <strong>Home</strong> — Comprehensive eye care hero sliders &amp; emergency links.</li>
                  <li className="flex items-center space-x-2"><span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span> <strong>About</strong> — Legacy of Disha, Dr. Debasish's board mission.</li>
                  <li className="flex items-center space-x-2"><span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span> <strong>Departments</strong> — Cataract, LASIK laser, Glaucoma &amp; Retinal scans.</li>
                  <li className="flex items-center space-x-2"><span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span> <strong>Doctors</strong> — Panel directory of leading surgeons with branch hours.</li>
                  <li className="flex items-center space-x-2"><span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span> <strong>Services</strong> — Community visual screening, diagnostic pricing catalog.</li>
                  <li className="flex items-center space-x-2"><span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span> <strong>Optical Store</strong> — Premium digital eyeglasses prescription store.</li>
                  <li className="flex items-center space-x-2"><span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span> <strong>Blog &amp; Contact</strong> — Healthcare tutorials, Branch map locations.</li>
                </ul>
              </div>

              {/* Portal Internals Side */}
              <div className="bg-slate-50 border p-5 rounded-2xl space-y-4">
                <span className="bg-blue-100 text-blue-900 text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider">HMS Enterprise EMR Portal Menu</span>
                <ul className="space-y-2.5 text-xs">
                  <li className="flex items-center space-x-2"><span className="w-1.5 h-1.5 rounded-full bg-blue-900"></span> <strong>Dashboard (Cockpit)</strong> — Live revenue, active beds &amp; disease donuts.</li>
                  <li className="flex items-center space-x-2"><span className="w-1.5 h-1.5 rounded-full bg-blue-900"></span> <strong>Patients &amp; Appointments</strong> — Comprehensive EMR files and live queue token board.</li>
                  <li className="flex items-center space-x-2"><span className="w-1.5 h-1.5 rounded-full bg-blue-900"></span> <strong>Consultation</strong> — Distance subjective refraction &amp; certified prescriptions.</li>
                  <li className="flex items-center space-x-2"><span className="w-1.5 h-1.5 rounded-full bg-blue-900"></span> <strong>Diagnostics &amp; Surgery</strong> — OCT scans, topography, Lens choices, and OT bookings.</li>
                  <li className="flex items-center space-x-2"><span className="w-1.5 h-1.5 rounded-full bg-blue-900"></span> <strong>Pharmacy &amp; Optical</strong> — Barcode stock trackers, frames dispensing &amp; lenses.</li>
                  <li className="flex items-center space-x-2"><span className="w-1.5 h-1.5 rounded-full bg-blue-900"></span> <strong>Billing &amp; Settings</strong> — Cashier itemization invoice, Star Cashless claim pre-auths.</li>
                </ul>
              </div>

            </div>
          </div>

        </div>
      )}

    </div>
  );
};
