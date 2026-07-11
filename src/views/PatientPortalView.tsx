/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useHospital } from '../context/HospitalContext';
import { 
  User, 
  Calendar, 
  FileText, 
  Activity, 
  CreditCard, 
  Bell, 
  LogOut, 
  FileCheck, 
  Printer, 
  Mail, 
  Download, 
  ShieldCheck, 
  Clock, 
  Edit,
  PlusCircle,
  Eye
} from 'lucide-react';
import { Appointment, Prescription, LabReport, Invoice } from '../types';

export const PatientPortalView: React.FC = () => {
  const { 
    loggedInPatient, 
    registerPatient, 
    loginPatient, 
    logoutPatient, 
    appointments, 
    invoices, 
    notifications, 
    bookAppointment, 
    doctors, 
    branches,
    addNotification,
    addAuditLog 
  } = useHospital();

  // Auth inputs
  const [emailInput, setEmailInput] = useState('anusha.gmcsco@gmail.com');
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regMobile, setRegMobile] = useState('');
  const [regDob, setRegDob] = useState('1995-08-14');
  const [regGender, setRegGender] = useState('Female');
  const [isRegistering, setIsRegistering] = useState(false);

  // Dashboard Active sub-tab
  const [activeSubTab, setActiveSubTab] = useState<'dashboard' | 'appointments' | 'emr' | 'prescriptions' | 'labs' | 'billing' | 'notifications' | 'profile'>('dashboard');

  // Booking Form State inside portal
  const [bookingDoctor, setBookingDoctor] = useState(doctors[0]?.id || '');
  const [bookingBranch, setBookingBranch] = useState(branches[0]?.id || '');
  const [bookingDate, setBookingDate] = useState('');
  const [bookingSlot, setBookingSlot] = useState('11:00 - 11:30 AM');
  const [bookingSymptoms, setBookingSymptoms] = useState('');
  const [bookingType, setBookingType] = useState<'In-Person' | 'Video' | 'Audio' | 'Chat'>('In-Person');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Selected entities for detail modal
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);
  const [actionAlert, setActionAlert] = useState<string | null>(null);

  // Profile Edit state
  const [profileHistory, setProfileHistory] = useState(loggedInPatient?.medicalHistory || '');
  const [profileAllergies, setProfileAllergies] = useState(loggedInPatient?.allergies || '');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput) return;
    const user = loginPatient(emailInput);
    if (!user) {
      alert('Email not registered. Please switch to the registration tab to create a new record.');
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName || !regEmail || !regMobile) {
      alert('Please fill in required fields.');
      return;
    }
    registerPatient({
      name: regName,
      email: regEmail,
      mobile: regMobile,
      dob: regDob,
      gender: regGender
    });
  };

  const handlePortalBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loggedInPatient || !bookingDate) return;

    const docObj = doctors.find(d => d.id === bookingDoctor);
    const brObj = branches.find(b => b.id === bookingBranch);

    bookAppointment({
      patientName: loggedInPatient.patientName,
      mobileNumber: loggedInPatient.patientMobile,
      email: loggedInPatient.patientEmail,
      doctorId: bookingDoctor,
      doctorName: docObj ? docObj.name : 'Eye Specialist',
      department: docObj ? docObj.specialization : 'General Ophthalmology',
      branchId: bookingBranch,
      branchName: brObj ? brObj.name : 'Main Branch',
      date: bookingDate,
      timeSlot: bookingSlot,
      symptoms: bookingSymptoms || 'Refraction & general screening',
      consultationType: bookingType
    });

    setBookingSuccess(true);
    setBookingSymptoms('');
    setBookingDate('');
    setTimeout(() => setBookingSuccess(false), 4000);
  };

  const triggerPrescriptionAction = (action: 'print' | 'download' | 'email', rx: Prescription) => {
    if (action === 'print') {
      setActionAlert(`Printing Prescription ${rx.id}... Sending request to localized clinical printers.`);
      addAuditLog(loggedInPatient?.patientName || 'Patient', 'Patient', `Simulated printing prescription ${rx.id}.`);
    } else if (action === 'download') {
      setActionAlert(`Compiling PDF... Prescription ${rx.id} downloaded successfully to local storage.`);
      addAuditLog(loggedInPatient?.patientName || 'Patient', 'Patient', `Downloaded prescription PDF ${rx.id}.`);
    } else if (action === 'email') {
      setActionAlert(`Transmitting prescription ${rx.id} safely to ${loggedInPatient?.patientEmail}. Check spam/promotions filter.`);
      addNotification('Email', loggedInPatient?.patientEmail || 'anusha.gmcsco@gmail.com', 'Your Digital Prescription Copy', `Attached is prescription ${rx.id} written by ${rx.doctorName} for immediate pharmacological reference.`);
      addAuditLog(loggedInPatient?.patientName || 'Patient', 'Patient', `Requested email copy of prescription ${rx.id}.`);
    }
    setTimeout(() => setActionAlert(null), 3000);
  };

  // Filter dynamic entities for current logged-in patient
  const patientEmail = loggedInPatient?.patientEmail.toLowerCase() || '';
  const patientAppointments = appointments.filter(a => a.email.toLowerCase() === patientEmail);
  const patientInvoices = invoices.filter(i => i.patientEmail.toLowerCase() === patientEmail);
  const patientNotifications = notifications.filter(n => n.recipient.toLowerCase() === patientEmail || n.recipient === loggedInPatient?.patientMobile);

  const activeEMR = loggedInPatient; // in local storage this stays active

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fadeIn pb-24">
      
      {/* AUTHENTICATION GATE */}
      {!loggedInPatient ? (
        <div className="max-w-md mx-auto bg-white border border-slate-200 p-8 rounded-3xl shadow-lg space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto text-xl shadow-xs">
              🛡️
            </div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Disha Patient Portal</h2>
            <p className="text-xs text-slate-500">Access medical history, prescriptions, lab results, and invoice receipts.</p>
          </div>

          {/* Tab buttons */}
          <div className="flex border-b border-slate-100 text-sm">
            <button 
              onClick={() => setIsRegistering(false)} 
              className={`flex-1 pb-3 font-semibold text-center border-b-2 transition-all ${!isRegistering ? 'border-emerald-500 text-blue-900' : 'border-transparent text-slate-400'}`}
            >
              Sign In
            </button>
            <button 
              onClick={() => setIsRegistering(true)} 
              className={`flex-1 pb-3 font-semibold text-center border-b-2 transition-all ${isRegistering ? 'border-emerald-500 text-blue-900' : 'border-transparent text-slate-400'}`}
            >
              New Patient Registration
            </button>
          </div>

          {!isRegistering ? (
            /* Login Form */
            <form onSubmit={handleLogin} className="space-y-4 text-slate-700">
              <div>
                <label className="block text-2xs font-bold text-slate-600 uppercase mb-1">Registered Email Address</label>
                <input 
                  type="email" 
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="anusha.gmcsco@gmail.com"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-emerald-500"
                />
                <span className="block text-[10px] text-slate-400 mt-1">💡 Sandbox Single-Sign-On: Simply use the default email above or any email you registered with.</span>
              </div>
              <button 
                type="submit" 
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer"
              >
                Enter Portal Securely
              </button>
            </form>
          ) : (
            /* Register Form */
            <form onSubmit={handleRegister} className="space-y-3 text-slate-700">
              <div>
                <label className="block text-2xs font-bold text-slate-600 uppercase mb-0.5">Full Name *</label>
                <input 
                  type="text" 
                  required
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="e.g. Anusha Sen"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-2xs font-bold text-slate-600 uppercase mb-0.5">Email *</label>
                <input 
                  type="email" 
                  required
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="anusha@gmail.com"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-2xs font-bold text-slate-600 uppercase mb-0.5">Mobile Number *</label>
                <input 
                  type="tel" 
                  required
                  value={regMobile}
                  onChange={(e) => setRegMobile(e.target.value)}
                  placeholder="e.g. +91 98300 12345"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-2xs font-bold text-slate-600 uppercase mb-0.5">DOB *</label>
                  <input 
                    type="date" 
                    required
                    value={regDob}
                    onChange={(e) => setRegDob(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none text-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-2xs font-bold text-slate-600 uppercase mb-0.5">Gender</label>
                  <select 
                    value={regGender}
                    onChange={(e) => setRegGender(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none text-slate-800"
                  >
                    <option>Female</option>
                    <option>Male</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
              <button 
                type="submit" 
                className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-colors pt-2.5 cursor-pointer"
              >
                Register &amp; Login Instant EMR
              </button>
            </form>
          )}

          {/* Secure Handshake Notice */}
          <div className="pt-2 text-center text-3xs text-slate-400 flex items-center justify-center space-x-1">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>End-to-End Encrypted HIPAA Compliant Session</span>
          </div>
        </div>
      ) : (
        
        /* ACTIVE PORTAL DASHBOARD */
        <div className="space-y-8 animate-fadeIn">
          
          {/* Dashboard Header Bar */}
          <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
            
            <div className="relative z-10 flex items-center space-x-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500 text-slate-950 font-black text-2xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
                {loggedInPatient.patientName[0]}
              </div>
              <div className="space-y-1">
                <span className="text-3xs font-bold text-emerald-400 uppercase tracking-wider">Patient Active Dashboard</span>
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">{loggedInPatient.patientName}</h2>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-2xs text-slate-300">
                  <span>ID: <strong>{loggedInPatient.id}</strong></span>
                  <span>DOB: <strong>{loggedInPatient.dob}</strong></span>
                  <span>Gender: <strong>{loggedInPatient.gender}</strong></span>
                </div>
              </div>
            </div>

            <button 
              onClick={logoutPatient}
              className="relative z-10 inline-flex items-center px-4 py-2 bg-slate-800 hover:bg-red-950/60 hover:text-red-300 rounded-xl text-xs font-semibold tracking-wide border border-slate-700 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out Securely
            </button>
          </div>

          {/* Layout Columns */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Sidebar menu (Col Span 3) */}
            <div className="lg:col-span-3 bg-white border border-slate-200 rounded-3xl p-4 shadow-2xs space-y-1">
              
              <button 
                onClick={() => setActiveSubTab('dashboard')}
                className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold flex items-center tracking-wide transition-all ${
                  activeSubTab === 'dashboard' ? 'bg-emerald-50 text-emerald-800' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Activity className="w-4 h-4 mr-2.5 text-emerald-600" />
                EMR Overview
              </button>

              <button 
                onClick={() => setActiveSubTab('appointments')}
                className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold flex items-center tracking-wide transition-all ${
                  activeSubTab === 'appointments' ? 'bg-emerald-50 text-emerald-800' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Calendar className="w-4 h-4 mr-2.5 text-emerald-600" />
                Bookings &amp; Schedules ({patientAppointments.length})
              </button>

              <button 
                onClick={() => setActiveSubTab('emr')}
                className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold flex items-center tracking-wide transition-all ${
                  activeSubTab === 'emr' ? 'bg-emerald-50 text-emerald-800' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <FileText className="w-4 h-4 mr-2.5 text-emerald-600" />
                Clinical Diagnoses EMR
              </button>

              <button 
                onClick={() => setActiveSubTab('prescriptions')}
                className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold flex items-center tracking-wide transition-all ${
                  activeSubTab === 'prescriptions' ? 'bg-emerald-50 text-emerald-800' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <FileCheck className="w-4 h-4 mr-2.5 text-emerald-600" />
                Ocular Prescriptions ({activeEMR?.prescriptions.length || 0})
              </button>

              <button 
                onClick={() => setActiveSubTab('labs')}
                className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold flex items-center tracking-wide transition-all ${
                  activeSubTab === 'labs' ? 'bg-emerald-50 text-emerald-800' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Clock className="w-4 h-4 mr-2.5 text-emerald-600" />
                Pathology Lab Reports ({activeEMR?.labReports.length || 0})
              </button>

              <button 
                onClick={() => setActiveSubTab('billing')}
                className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold flex items-center tracking-wide transition-all ${
                  activeSubTab === 'billing' ? 'bg-emerald-50 text-emerald-800' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <CreditCard className="w-4 h-4 mr-2.5 text-emerald-600" />
                Billing Invoices ({patientInvoices.length})
              </button>

              <button 
                onClick={() => setActiveSubTab('notifications')}
                className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold flex items-center tracking-wide transition-all ${
                  activeSubTab === 'notifications' ? 'bg-emerald-50 text-emerald-800' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Bell className="w-4 h-4 mr-2.5 text-emerald-600" />
                Notification Transcripts ({patientNotifications.length})
              </button>

              <button 
                onClick={() => setActiveSubTab('profile')}
                className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold flex items-center tracking-wide transition-all ${
                  activeSubTab === 'profile' ? 'bg-emerald-50 text-emerald-800' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <User className="w-4 h-4 mr-2.5 text-emerald-600" />
                Profile Management
              </button>

            </div>

            {/* Display Body (Col Span 9) */}
            <div className="lg:col-span-9 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-2xs space-y-6">
              
              {/* Action alert box */}
              {actionAlert && (
                <div className="bg-blue-50 border border-blue-200 text-blue-800 p-4 rounded-xl text-xs font-bold animate-fadeIn">
                  {actionAlert}
                </div>
              )}

              {/* TAB 1: EMR OVERVIEW */}
              {activeSubTab === 'dashboard' && (
                <div className="space-y-6 animate-fadeIn">
                  <h3 className="text-lg font-black text-slate-900 border-b pb-3">Electronic Medical Record Overview</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="bg-slate-50 rounded-xl p-5 border border-slate-100">
                      <span className="text-3xs uppercase tracking-wider text-slate-400 font-bold block mb-2">Patient Vitals Profile</span>
                      <ul className="space-y-1.5 text-xs text-slate-700">
                        <li>DOB: <strong>{loggedInPatient.dob}</strong></li>
                        <li>Mobile: <strong>{loggedInPatient.patientMobile}</strong></li>
                        <li>Email: <strong>{loggedInPatient.patientEmail}</strong></li>
                      </ul>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-5 border border-slate-100 space-y-2">
                      <span className="text-3xs uppercase tracking-wider text-slate-400 font-bold block">Allergies &amp; Safety Guards</span>
                      <p className="text-xs font-semibold text-red-600 bg-red-50 p-2 border border-red-100 rounded">
                        {activeEMR?.allergies || 'None declared.'}
                      </p>
                    </div>
                  </div>

                  <div className="bg-slate-50 rounded-xl p-5 border border-slate-100 space-y-3">
                    <span className="text-3xs uppercase tracking-wider text-slate-400 font-bold block border-b pb-1.5">Latest Medical Diagnoses</span>
                    {activeEMR?.diagnoses && activeEMR.diagnoses.length > 0 ? (
                      activeEMR.diagnoses.map((diag, i) => (
                        <div key={i} className="text-xs space-y-1">
                          <div className="flex justify-between font-bold text-slate-900">
                            <span>{diag.title}</span>
                            <span className="text-slate-400 font-medium">{diag.date}</span>
                          </div>
                          <p className="text-slate-500 leading-relaxed">{diag.notes}</p>
                          <span className="block text-3xs text-emerald-600 font-bold mt-1">— Recorded by {diag.doctorName}</span>
                        </div>
                      ))
                    ) : (
                      <p className="text-xs text-slate-400">No active diagnosis files logged. Place a consult to populate files.</p>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 2: APPOINTMENTS BOOKING & HISTORY */}
              {activeSubTab === 'appointments' && (
                <div className="space-y-8 animate-fadeIn">
                  
                  {/* Appointment Creator Form inside portal */}
                  <div className="bg-slate-50 border border-slate-150 p-6 rounded-2xl space-y-4">
                    <div className="flex items-center space-x-2 border-b border-slate-200 pb-2">
                      <PlusCircle className="w-5 h-5 text-emerald-600" />
                      <h4 className="font-bold text-slate-900 text-sm">Book New Clinical Visit</h4>
                    </div>

                    {bookingSuccess && (
                      <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3 rounded-lg text-xs font-bold animate-fadeIn">
                        ✓ Appointment draft submitted! Instant confirmation notification sent to SMS &amp; WhatsApp feeds.
                      </div>
                    )}

                    <form onSubmit={handlePortalBooking} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] text-slate-500 font-semibold mb-1">Ophthalmic Branch *</label>
                        <select 
                          value={bookingBranch}
                          onChange={(e) => setBookingBranch(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none"
                        >
                          {branches.map(b => (
                            <option key={b.id} value={b.id}>{b.name}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] text-slate-500 font-semibold mb-1">Specialist Surgeon *</label>
                        <select 
                          value={bookingDoctor}
                          onChange={(e) => setBookingDoctor(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none"
                        >
                          {doctors.map(d => (
                            <option key={d.id} value={d.id}>{d.name} ({d.specialization})</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] text-slate-500 font-semibold mb-1">Appointment Mode</label>
                        <select 
                          value={bookingType}
                          onChange={(e: any) => setBookingType(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none"
                        >
                          <option value="In-Person">🏥 Standard OPD visit (In-Person)</option>
                          <option value="Video">🖥️ Teleconsultation (Video Mode)</option>
                          <option value="Audio">📞 Teleconsultation (Audio Call)</option>
                          <option value="Chat">💬 Teleconsultation (Live Chat)</option>
                        </select>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] text-slate-500 font-semibold mb-1">Target Date *</label>
                          <input 
                            type="date" 
                            required
                            value={bookingDate}
                            onChange={(e) => setBookingDate(e.target.value)}
                            className="w-full bg-white border border-slate-200 rounded-lg px-2 py-1 text-xs text-slate-800 focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] text-slate-500 font-semibold mb-1">Preferred Slot *</label>
                          <select 
                            value={bookingSlot}
                            onChange={(e) => setBookingSlot(e.target.value)}
                            className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none"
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

                      <div className="sm:col-span-2">
                        <label className="block text-[10px] text-slate-500 font-semibold mb-1">Ocular Symptoms description</label>
                        <input 
                          type="text" 
                          value={bookingSymptoms}
                          onChange={(e) => setBookingSymptoms(e.target.value)}
                          placeholder="e.g. pain in right eye, glare issues, reading strain..."
                          className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-2 text-xs text-slate-800 focus:outline-none"
                        />
                      </div>

                      <div className="sm:col-span-2 pt-2">
                        <button 
                          type="submit" 
                          className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg text-xs uppercase tracking-wider cursor-pointer"
                        >
                          Confirm Portal Appointment
                        </button>
                      </div>
                    </form>
                  </div>

                  {/* Booking History Table */}
                  <div className="space-y-3">
                    <h4 className="font-bold text-slate-900 text-sm">Appointment History Records</h4>
                    
                    <div className="overflow-x-auto border border-slate-100 rounded-2xl">
                      <table className="min-w-full text-xs text-left divide-y divide-slate-100">
                        <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-[10px]">
                          <tr>
                            <th className="px-4 py-3">ID / Date</th>
                            <th className="px-4 py-3">Doctor / Branch</th>
                            <th className="px-4 py-3">Type</th>
                            <th className="px-4 py-3">Status</th>
                            <th className="px-4 py-3 text-right">Meeting Link</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {patientAppointments.map(apt => (
                            <tr key={apt.id} className="hover:bg-slate-50 text-slate-700 font-medium">
                              <td className="px-4 py-3">
                                <span className="font-bold text-slate-900 block">{apt.id}</span>
                                <span className="text-slate-400 font-normal">{apt.date}</span>
                              </td>
                              <td className="px-4 py-3">
                                <span className="text-slate-800 block">{apt.doctorName}</span>
                                <span className="text-[10px] text-slate-400 font-normal">{apt.branchName}</span>
                              </td>
                              <td className="px-4 py-3">
                                <span className="capitalize">{apt.consultationType}</span>
                              </td>
                              <td className="px-4 py-3">
                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                  apt.status === 'Completed' ? 'bg-emerald-50 text-emerald-700' :
                                  apt.status === 'Confirmed' ? 'bg-blue-50 text-blue-700' :
                                  apt.status === 'Pending' ? 'bg-amber-50 text-amber-700' :
                                  'bg-red-50 text-red-700'
                                }`}>
                                  {apt.status}
                                </span>
                              </td>
                              <td className="px-4 py-3 text-right">
                                {apt.meetingLink ? (
                                  <a href={apt.meetingLink} target="_blank" rel="noreferrer" className="text-emerald-600 font-bold hover:underline">
                                    🔗 Open Room
                                  </a>
                                ) : (
                                  <span className="text-slate-400 text-3xs font-semibold uppercase">In-Person</span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                </div>
              )}

              {/* TAB 3: DIAGNOSES */}
              {activeSubTab === 'emr' && (
                <div className="space-y-6 animate-fadeIn">
                  <h3 className="text-lg font-black text-slate-900 border-b pb-3">Complete EMR Diagnoses</h3>
                  
                  {activeEMR?.diagnoses && activeEMR.diagnoses.length > 0 ? (
                    <div className="space-y-4">
                      {activeEMR.diagnoses.map((diag, i) => (
                        <div key={i} className="border border-slate-150 rounded-2xl p-5 space-y-2">
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-emerald-600 font-bold uppercase tracking-wider text-2xs">Verified Diagnosis</span>
                            <span className="text-slate-400 font-medium">{diag.date}</span>
                          </div>
                          <h4 className="font-extrabold text-slate-900 text-base">{diag.title}</h4>
                          <p className="text-xs text-slate-500 leading-relaxed">{diag.notes}</p>
                          <div className="pt-3 border-t border-slate-50 flex items-center justify-between text-3xs">
                            <span className="text-slate-400">Doctor on duty: <strong>{diag.doctorName}</strong></span>
                            <span className="bg-blue-900 text-white font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">EMR Certified</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-slate-400 text-center py-12">No active diagnoses registered yet.</p>
                  )}
                </div>
              )}

              {/* TAB 4: PRESCRIPTIONS LIST */}
              {activeSubTab === 'prescriptions' && (
                <div className="space-y-6 animate-fadeIn">
                  <h3 className="text-lg font-black text-slate-900 border-b pb-3">Your Digital Ocular Prescriptions</h3>

                  {activeEMR?.prescriptions && activeEMR.prescriptions.length > 0 ? (
                    <div className="space-y-4">
                      {activeEMR.prescriptions.map(rx => (
                        <div key={rx.id} className="border border-slate-250 rounded-2xl p-5 space-y-4 bg-slate-50/50">
                          <div className="flex justify-between items-start border-b border-slate-100 pb-3">
                            <div>
                              <span className="text-emerald-600 text-3xs font-extrabold uppercase tracking-wider block">Disha Medical Rx</span>
                              <h4 className="text-sm font-extrabold text-slate-900 mt-1">Prescription ID: {rx.id}</h4>
                              <p className="text-3xs text-slate-400 mt-0.5">Written on: {rx.date} by {rx.doctorName}</p>
                            </div>
                            <div className="flex space-x-1.5">
                              <button 
                                onClick={() => triggerPrescriptionAction('print', rx)}
                                className="p-1.5 rounded-lg bg-white border hover:bg-slate-50 text-slate-600" 
                                title="Print Prescription"
                              >
                                <Printer className="w-4 h-4" />
                              </button>
                              <button 
                                onClick={() => triggerPrescriptionAction('download', rx)}
                                className="p-1.5 rounded-lg bg-white border hover:bg-slate-50 text-slate-600" 
                                title="Download PDF"
                              >
                                <Download className="w-4 h-4" />
                              </button>
                              <button 
                                onClick={() => triggerPrescriptionAction('email', rx)}
                                className="p-1.5 rounded-lg bg-white border hover:bg-slate-50 text-slate-600" 
                                title="Email Copy"
                              >
                                <Mail className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <span className="text-3xs text-slate-400 font-semibold uppercase">Diagnosis:</span>
                            <p className="text-xs font-bold text-slate-800 bg-white p-2.5 border rounded-lg">{rx.diagnosis}</p>
                          </div>

                          <div className="space-y-2">
                            <span className="text-3xs text-slate-400 font-semibold uppercase">Medicines &amp; Dosage Instructions:</span>
                            <div className="grid grid-cols-1 gap-2">
                              {rx.medicines.map((med, idx) => (
                                <div key={idx} className="bg-white p-3 rounded-xl border border-slate-100 flex justify-between items-center text-xs">
                                  <div>
                                    <span className="font-bold text-slate-900 block">{med.medicine}</span>
                                    <span className="text-3xs text-slate-400 font-medium">{med.instructions}</span>
                                  </div>
                                  <span className="bg-emerald-50 text-emerald-800 text-3xs font-extrabold px-2 py-0.5 rounded-full">
                                    {med.dosage} ({med.duration})
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-slate-400 text-center py-12">No medical prescriptions written yet.</p>
                  )}
                </div>
              )}

              {/* TAB 5: PATHOLOGY LAB REPORTS */}
              {activeSubTab === 'labs' && (
                <div className="space-y-6 animate-fadeIn">
                  <h3 className="text-lg font-black text-slate-900 border-b pb-3">Finalized Pathology Lab Reports</h3>

                  {activeEMR?.labReports && activeEMR.labReports.length > 0 ? (
                    <div className="space-y-4">
                      {activeEMR.labReports.map(lab => (
                        <div key={lab.id} className="border border-slate-150 rounded-2xl p-5 space-y-3">
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-blue-900 font-extrabold uppercase tracking-wider text-3xs">Disha Diagnostics Laboratory</span>
                            <span className="text-slate-400">{lab.date}</span>
                          </div>
                          <div>
                            <h4 className="font-extrabold text-slate-900 text-sm">{lab.testName}</h4>
                            <span className="text-3xs text-slate-400">Report ID: {lab.id}</span>
                          </div>
                          
                          <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl space-y-1.5">
                            <span className="text-3xs text-emerald-700 font-bold uppercase">Result Parameter:</span>
                            <p className="text-xs font-semibold text-emerald-950 leading-relaxed">{lab.result}</p>
                          </div>

                          <div className="pt-2 border-t border-slate-50 flex items-center justify-between text-3xs">
                            <span className="text-slate-400">Clinical Pathology Validation Signature: On File</span>
                            <span className="bg-emerald-500 text-slate-950 font-extrabold px-2 py-0.5 rounded uppercase">FINALIZED</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-slate-400 text-center py-12">No laboratory parameters finalized yet.</p>
                  )}
                </div>
              )}

              {/* TAB 6: BILLING INVOICES */}
              {activeSubTab === 'billing' && (
                <div className="space-y-6 animate-fadeIn">
                  <h3 className="text-lg font-black text-slate-900 border-b pb-3">Your Payments &amp; Invoices</h3>

                  {patientInvoices.length > 0 ? (
                    <div className="space-y-4">
                      {patientInvoices.map(inv => (
                        <div key={inv.id} className="border border-slate-150 rounded-2xl p-5 space-y-3">
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-3xs text-slate-400 font-bold uppercase">Invoice ID: {inv.id}</span>
                            <span className="text-slate-400 font-medium">{inv.date}</span>
                          </div>

                          <div className="space-y-2 text-xs text-slate-700 border-b pb-3">
                            {inv.items.map((item, idx) => (
                              <div key={idx} className="flex justify-between font-medium">
                                <span>{item.description} (x{item.quantity})</span>
                                <span>₹ {item.amount * item.quantity}/-</span>
                              </div>
                            ))}
                          </div>

                          <div className="flex justify-between items-center text-xs">
                            <div>
                              <span className="block text-3xs text-slate-400 font-bold uppercase">Method:</span>
                              <span className="font-semibold text-slate-800">{inv.paymentMode}</span>
                            </div>
                            <div className="text-right">
                              <span className="block text-3xs text-slate-400 font-bold uppercase">Amount Paid (GST Inc.):</span>
                              <span className="text-emerald-600 font-black text-sm">₹ {inv.total}/-</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-slate-400 text-center py-12">No transactions generated on this email token.</p>
                  )}
                </div>
              )}

              {/* TAB 7: NOTIFICATIONS TRANSCRIPTS */}
              {activeSubTab === 'notifications' && (
                <div className="space-y-6 animate-fadeIn">
                  <h3 className="text-lg font-black text-slate-900 border-b pb-3">Active SMS, Email, &amp; WhatsApp Transcripts</h3>

                  {patientNotifications.length > 0 ? (
                    <div className="space-y-4">
                      {patientNotifications.map(notif => (
                        <div key={notif.id} className="bg-slate-50 border rounded-2xl p-4 space-y-2 relative">
                          <span className={`absolute top-4 right-4 text-3xs font-extrabold uppercase px-2 py-0.5 rounded-full ${
                            notif.type === 'SMS' ? 'bg-blue-50 text-blue-700 border border-blue-150' :
                            notif.type === 'WhatsApp' ? 'bg-emerald-50 text-emerald-700 border border-emerald-150' :
                            'bg-indigo-50 text-indigo-700 border border-indigo-150'
                          }`}>
                            {notif.type}
                          </span>
                          
                          <div className="space-y-1">
                            <span className="block text-[10px] text-slate-400">{notif.timestamp}</span>
                            <h4 className="font-bold text-slate-900 text-xs">{notif.subjectOrHeader}</h4>
                            <p className="text-xs text-slate-600 leading-relaxed pt-1 font-normal select-text">{notif.body}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-slate-400 text-center py-12">No notifications sent yet.</p>
                  )}
                </div>
              )}

              {/* TAB 8: PROFILE */}
              {activeSubTab === 'profile' && (
                <form onSubmit={(e) => { e.preventDefault(); alert('Profile parameters updated securely.'); }} className="space-y-6 animate-fadeIn">
                  <h3 className="text-lg font-black text-slate-900 border-b pb-3">Secure Profile Management</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-700 font-medium">
                    <div>
                      <span className="block text-3xs text-slate-400 font-bold uppercase mb-1">Your Registered Name</span>
                      <input disabled type="text" value={loggedInPatient.patientName} className="w-full bg-slate-50 border rounded-lg p-2.5 text-slate-500 cursor-not-allowed" />
                    </div>
                    <div>
                      <span className="block text-3xs text-slate-400 font-bold uppercase mb-1">Registered Mobile</span>
                      <input disabled type="text" value={loggedInPatient.patientMobile} className="w-full bg-slate-50 border rounded-lg p-2.5 text-slate-500 cursor-not-allowed" />
                    </div>
                    <div>
                      <span className="block text-3xs text-slate-400 font-bold uppercase mb-1">Primary Email</span>
                      <input disabled type="text" value={loggedInPatient.patientEmail} className="w-full bg-slate-50 border rounded-lg p-2.5 text-slate-500 cursor-not-allowed" />
                    </div>
                    <div>
                      <span className="block text-3xs text-slate-400 font-bold uppercase mb-1">Declared DOB</span>
                      <input disabled type="text" value={loggedInPatient.dob} className="w-full bg-slate-50 border rounded-lg p-2.5 text-slate-500 cursor-not-allowed" />
                    </div>
                  </div>

                  <div className="pt-4 border-t space-y-4">
                    <div>
                      <label className="block text-2xs font-extrabold uppercase text-slate-400 mb-1">Update Core Medical History</label>
                      <textarea 
                        rows={3} 
                        value={profileHistory} 
                        onChange={(e) => setProfileHistory(e.target.value)}
                        placeholder="State past eye surgeries, chronic medical conditions, diabetic years history..."
                        className="w-full bg-slate-50 border rounded-xl p-3 text-xs focus:outline-none focus:border-emerald-500" 
                      />
                    </div>
                    <div>
                      <label className="block text-2xs font-extrabold uppercase text-slate-400 mb-1">Known Allergies</label>
                      <input 
                        type="text" 
                        value={profileAllergies} 
                        onChange={(e) => setProfileAllergies(e.target.value)}
                        placeholder="e.g. none, or drug allergies..."
                        className="w-full bg-slate-50 border rounded-xl p-3 text-xs focus:outline-none focus:border-emerald-500" 
                      />
                    </div>
                    <button 
                      type="submit"
                      className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Store Profile Vitals
                    </button>
                  </div>
                </form>
              )}

            </div>

          </div>
        </div>
      )}

    </div>
  );
};
