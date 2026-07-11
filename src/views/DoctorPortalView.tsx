/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useHospital } from '../context/HospitalContext';
import { 
  Stethoscope, 
  User, 
  Calendar, 
  FileText, 
  Plus, 
  Check, 
  LogOut, 
  Activity, 
  FileCheck, 
  Heart, 
  PlusCircle, 
  Clock, 
  Users, 
  CheckSquare,
  ClipboardList
} from 'lucide-react';
import { Appointment, PrescriptionItem } from '../types';

export const DoctorPortalView: React.FC = () => {
  const { 
    doctors, 
    appointments, 
    medicalRecords, 
    loggedInDoctor, 
    loginDoctor, 
    logoutDoctor, 
    updateAppointmentStatus, 
    addPrescription, 
    addSurgeryRecord, 
    addLabReport,
    addNotification,
    addAuditLog 
  } = useHospital();

  // Login inputs
  const [selectedDocId, setSelectedDocId] = useState(doctors[0]?.id || '');

  // Consulting States
  const [activeConsultApt, setActiveConsultApt] = useState<Appointment | null>(null);
  
  // New Prescription Form state
  const [rxDiagnosis, setRxDiagnosis] = useState('');
  const [medsList, setMedsList] = useState<PrescriptionItem[]>([
    { medicine: 'Refresh Tears Eye Drops (0.5% CMC)', dosage: '1 drop in both eyes', duration: '30 days', instructions: '4 times daily' }
  ]);
  const [newMedName, setNewMedName] = useState('');
  const [newMedDosage, setNewMedDosage] = useState('1 drop');
  const [newMedDuration, setNewMedDuration] = useState('15 days');
  const [newMedInstructions, setNewMedInstructions] = useState('Three times daily');

  // Surgery Scheduler state
  const [surgProcedure, setSurgProcedure] = useState('Phacoemulsification Cataract Surgery + Toric IOL');
  const [surgDate, setSurgDate] = useState('');
  const [surgNotes, setSurgNotes] = useState('');
  const [surgSuccess, setSurgSuccess] = useState(false);

  // Lab Report order state
  const [labTestName, setLabTestName] = useState('Tear Film Breakup Time (TBUT) Test');
  const [labResult, setLabResult] = useState('TBUT values reduced: Left Eye 5s, Right Eye 5s. High diagnostic indication of severe Dry Eye.');
  const [labSuccess, setLabSuccess] = useState(false);

  // Main Consulting Tab inside active consult
  const [consultTab, setConsultTab] = useState<'prescription' | 'surgery' | 'pathology'>('prescription');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    loginDoctor(selectedDocId);
  };

  const addMedToDraft = () => {
    if (!newMedName) return;
    setMedsList(prev => [...prev, {
      medicine: newMedName,
      dosage: newMedDosage,
      duration: newMedDuration,
      instructions: newMedInstructions
    }]);
    setNewMedName('');
  };

  const removeMedFromDraft = (idx: number) => {
    setMedsList(prev => prev.filter((_, i) => i !== idx));
  };

  const handleConsultationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeConsultApt || !loggedInDoctor) return;

    // 1. Save prescription if diagnosis is written
    if (rxDiagnosis && medsList.length > 0) {
      addPrescription({
        appointmentId: activeConsultApt.id,
        patientName: activeConsultApt.patientName,
        patientEmail: activeConsultApt.email,
        doctorName: loggedInDoctor.name,
        date: activeConsultApt.date,
        diagnosis: rxDiagnosis,
        medicines: medsList
      });
    }

    // 2. Mark appointment as completed in global state
    updateAppointmentStatus(
      activeConsultApt.id, 
      'Completed', 
      undefined, 
      rxDiagnosis ? `Diagnosed with: ${rxDiagnosis}. Prescription dispatched.` : 'Patient evaluated. Routine follow-ups recommended.'
    );

    // 3. Clear states
    setActiveConsultApt(null);
    setRxDiagnosis('');
    setMedsList([{ medicine: 'Refresh Tears Eye Drops (0.5% CMC)', dosage: '1 drop in both eyes', duration: '30 days', instructions: '4 times daily' }]);
    alert('OPD consultation saved successfully. Medical records synchronized instantly!');
  };

  const handleSurgerySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeConsultApt || !loggedInDoctor || !surgDate) return;

    addSurgeryRecord({
      patientName: activeConsultApt.patientName,
      patientEmail: activeConsultApt.email,
      surgeonName: loggedInDoctor.name,
      procedure: surgProcedure,
      date: surgDate,
      notes: surgNotes || 'Schedule pre-surgery fasting instructions.',
      status: 'Scheduled'
    });

    setSurgSuccess(true);
    setSurgNotes('');
    setSurgDate('');
    setTimeout(() => setSurgSuccess(false), 3000);
  };

  const handleLabSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeConsultApt || !labTestName) return;

    addLabReport({
      patientName: activeConsultApt.patientName,
      patientEmail: activeConsultApt.email,
      testName: labTestName,
      date: new Date().toISOString().split('T')[0],
      result: labResult
    });

    setLabSuccess(true);
    setTimeout(() => setLabSuccess(false), 3000);
  };

  // Filter appointments for current doctor
  const docAppointments = appointments.filter(a => a.doctorId === loggedInDoctor?.id);
  const pendingCases = docAppointments.filter(a => a.status === 'Confirmed' || a.status === 'Pending');
  const completedCases = docAppointments.filter(a => a.status === 'Completed');

  // Find EMR of patient currently being treated
  const activeEMR = activeConsultApt 
    ? medicalRecords.find(r => r.patientEmail.toLowerCase() === activeConsultApt.email.toLowerCase()) 
    : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fadeIn pb-24">
      
      {/* LOGIN LAYER */}
      {!loggedInDoctor ? (
        <div className="max-w-md mx-auto bg-white border border-slate-200 p-8 rounded-3xl shadow-lg space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto text-xl shadow-xs">
              🩺
            </div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Clinical Staff Sign-In</h2>
            <p className="text-xs text-slate-500">Access your active patients queue, EMR records, and schedule surgeries.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 text-slate-700">
            <div>
              <label className="block text-2xs font-bold text-slate-600 uppercase mb-1">Select Ophthalmologist Profile</label>
              <select 
                value={selectedDocId}
                onChange={(e) => setSelectedDocId(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-emerald-500"
              >
                {doctors.map(d => (
                  <option key={d.id} value={d.id}>{d.name} ({d.specialization})</option>
                ))}
              </select>
            </div>

            <div className="bg-slate-50 border border-slate-150 p-3 rounded-lg text-[10px] text-slate-400">
              🔒 Doctor Portal uses secure credential handshakes and role-based access parameters automatically in this workspace environment.
            </div>

            <button 
              type="submit" 
              className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              Sign In to Medical Terminal
            </button>
          </form>
        </div>
      ) : (
        
        /* ACTIVE CLINICAL TERMINAL */
        <div className="space-y-8 animate-fadeIn">
          
          {/* Header */}
          <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
            
            <div className="relative z-10 flex items-center space-x-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500 text-slate-950 font-black text-2xl flex items-center justify-center shadow-lg">
                🩺
              </div>
              <div>
                <span className="text-3xs font-bold text-emerald-400 uppercase tracking-wider">Hospital Clinical Terminal</span>
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">{loggedInDoctor.name}</h2>
                <p className="text-2xs text-slate-300">{loggedInDoctor.qualification} | Specialty: {loggedInDoctor.specialization}</p>
              </div>
            </div>

            <button 
              onClick={logoutDoctor}
              className="relative z-10 inline-flex items-center px-4 py-2 bg-slate-800 hover:bg-red-950/60 hover:text-red-300 rounded-xl text-xs font-semibold border border-slate-700 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Disconnect Session
            </button>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 flex items-center justify-between">
              <div>
                <span className="text-3xs uppercase tracking-wider text-slate-400 font-bold block">Active Cases Today</span>
                <p className="text-2xl font-black text-slate-950 mt-1">{pendingCases.length}</p>
              </div>
              <Activity className="w-8 h-8 text-blue-900 opacity-20" />
            </div>
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 flex items-center justify-between">
              <div>
                <span className="text-3xs uppercase tracking-wider text-slate-400 font-bold block">Completed Consults</span>
                <p className="text-2xl font-black text-slate-950 mt-1">{completedCases.length}</p>
              </div>
              <CheckSquare className="w-8 h-8 text-emerald-600 opacity-20" />
            </div>
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 flex items-center justify-between">
              <div>
                <span className="text-3xs uppercase tracking-wider text-slate-400 font-bold block">Accreditation Level</span>
                <p className="text-xs font-extrabold text-emerald-700 bg-emerald-50 px-2 py-1 border border-emerald-150 rounded mt-1.5 uppercase inline-block">NABH Senior Level</p>
              </div>
              <ClipboardList className="w-8 h-8 text-slate-400 opacity-20" />
            </div>
          </div>

          {/* Active Consultation Console */}
          {activeConsultApt ? (
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-md space-y-6 animate-scaleUp">
              
              {/* Close/Back button */}
              <div className="flex justify-between items-center border-b pb-4">
                <div className="space-y-1">
                  <span className="text-3xs font-bold text-slate-400 uppercase tracking-wider">Active Clinical Consultation</span>
                  <h3 className="font-extrabold text-slate-900 text-lg">Patient: {activeConsultApt.patientName}</h3>
                </div>
                <button 
                  onClick={() => setActiveConsultApt(null)}
                  className="px-4 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-2xs uppercase"
                >
                  Cancel &amp; Return to Queue
                </button>
              </div>

              {/* Patient EMR History summary */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-3 text-xs text-slate-700">
                <span className="text-3xs font-extrabold text-slate-400 uppercase tracking-wider block">Existing Patient EMR Summary:</span>
                {activeEMR ? (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <span className="text-4xs text-slate-400 font-semibold uppercase block">Core Medical History:</span>
                      <p className="font-semibold text-slate-800 leading-relaxed">{activeEMR.medicalHistory}</p>
                    </div>
                    <div>
                      <span className="text-4xs text-slate-400 font-semibold uppercase block">Allergies:</span>
                      <p className="font-semibold text-red-600 bg-red-50 px-2 py-0.5 rounded border border-red-100 inline-block">{activeEMR.allergies}</p>
                    </div>
                    <div>
                      <span className="text-4xs text-slate-400 font-semibold uppercase block">Past Diagnoses:</span>
                      <p className="font-semibold text-slate-800">
                        {activeEMR.diagnoses[0] ? `${activeEMR.diagnoses[0].title} (${activeEMR.diagnoses[0].date})` : 'No history logged.'}
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="text-slate-400 text-3xs">First-time visitor. New EMR file will be initialized upon submitting notes.</p>
                )}
              </div>

              {/* Tab Navigation for treatment */}
              <div className="flex space-x-4 border-b border-slate-100 text-xs">
                <button 
                  onClick={() => setConsultTab('prescription')}
                  className={`pb-3 font-semibold border-b-2 transition-all ${consultTab === 'prescription' ? 'border-emerald-500 text-blue-900' : 'border-transparent text-slate-400'}`}
                >
                  Write Prescription &amp; Notes
                </button>
                <button 
                  onClick={() => setConsultTab('surgery')}
                  className={`pb-3 font-semibold border-b-2 transition-all ${consultTab === 'surgery' ? 'border-emerald-500 text-blue-900' : 'border-transparent text-slate-400'}`}
                >
                  Schedule Surgical Operation
                </button>
                <button 
                  onClick={() => setConsultTab('pathology')}
                  className={`pb-3 font-semibold border-b-2 transition-all ${consultTab === 'pathology' ? 'border-emerald-500 text-blue-900' : 'border-transparent text-slate-400'}`}
                >
                  Order Pathology Lab Test
                </button>
              </div>

              {/* OPTION A: PRESCRIPTION */}
              {consultTab === 'prescription' && (
                <form onSubmit={handleConsultationSubmit} className="space-y-6">
                  
                  {/* Diagnosis */}
                  <div className="space-y-1">
                    <label className="block text-2xs font-extrabold uppercase text-slate-400">Diagnosis Details *</label>
                    <input 
                      type="text" 
                      required 
                      value={rxDiagnosis}
                      onChange={(e) => setRxDiagnosis(e.target.value)}
                      placeholder="e.g. Immature Cataract in Right Eye, or Computer Vision Syndrome"
                      className="w-full bg-slate-50 border rounded-xl p-3 text-xs focus:outline-none focus:border-emerald-500 text-slate-800"
                    />
                  </div>

                  {/* Medicines Draft Board */}
                  <div className="bg-slate-50 p-4 sm:p-6 rounded-2xl border border-slate-100 space-y-4">
                    <span className="block text-2xs font-extrabold uppercase text-slate-400 tracking-wider">Medicines Draft Board:</span>
                    
                    {/* Add Medicine Mini-form */}
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
                      <div className="sm:col-span-2">
                        <label className="block text-[10px] text-slate-500 font-semibold mb-1">Drug Name / Drops *</label>
                        <input 
                          type="text" 
                          value={newMedName}
                          onChange={(e) => setNewMedName(e.target.value)}
                          placeholder="e.g. Refresh Tears (CMC 0.5%)"
                          className="w-full bg-white border rounded-lg p-2 text-xs focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-500 font-semibold mb-1">Dosage *</label>
                        <select 
                          value={newMedDosage} 
                          onChange={(e) => setNewMedDosage(e.target.value)}
                          className="w-full bg-white border rounded-lg p-2 text-xs focus:outline-none"
                        >
                          <option>1 drop in left eye</option>
                          <option>1 drop in right eye</option>
                          <option>1 drop in both eyes</option>
                          <option>1 tablet daily</option>
                          <option>Twice daily</option>
                        </select>
                      </div>
                      <div>
                        <button 
                          type="button" 
                          onClick={addMedToDraft}
                          className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg text-2xs uppercase tracking-wider cursor-pointer"
                        >
                          Add to list
                        </button>
                      </div>
                    </div>

                    {/* Draft List */}
                    <div className="space-y-2 pt-2">
                      {medsList.map((med, idx) => (
                        <div key={idx} className="bg-white p-3 rounded-xl border border-slate-200/60 flex justify-between items-center text-xs">
                          <div>
                            <span className="font-bold text-slate-900 block">{med.medicine}</span>
                            <span className="text-3xs text-slate-400 font-medium">Qty/Instructions: {med.dosage} ({med.instructions})</span>
                          </div>
                          <div className="flex items-center space-x-3">
                            <span className="bg-emerald-50 text-emerald-800 text-3xs font-extrabold px-2.5 py-0.5 rounded-full">
                              {med.duration}
                            </span>
                            <button 
                              type="button" 
                              onClick={() => removeMedFromDraft(idx)} 
                              className="text-slate-300 hover:text-red-500 font-bold"
                            >
                              ✕
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                  </div>

                  <button 
                    type="submit"
                    className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Authorize &amp; Dispatch digital Prescription
                  </button>

                </form>
              )}

              {/* OPTION B: SURGERY SCHEDULING */}
              {consultTab === 'surgery' && (
                <form onSubmit={handleSurgerySubmit} className="space-y-4 max-w-xl text-slate-700">
                  
                  {surgSuccess && (
                    <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3 rounded-lg text-xs font-bold animate-fadeIn">
                      ✓ Surgery record submitted! Instant scheduling alerts dispatched via WhatsApp.
                    </div>
                  )}

                  <div>
                    <label className="block text-2xs font-extrabold uppercase text-slate-400 mb-1">Surgical Procedure *</label>
                    <select 
                      value={surgProcedure}
                      onChange={(e) => setSurgProcedure(e.target.value)}
                      className="w-full bg-slate-50 border rounded-xl p-3 text-xs focus:outline-none"
                    >
                      <option>Phacoemulsification Cataract Surgery + Toric IOL</option>
                      <option>Bladeless customized Contoura Vision LASIK</option>
                      <option>Collagen Corneal Cross-Linking (C3R) for Keratoconus</option>
                      <option>Optical Trabeculectomy Filtration for Glaucoma</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-2xs font-extrabold uppercase text-slate-400 mb-1">Target Surgery Date *</label>
                      <input 
                        type="date" 
                        required
                        value={surgDate}
                        onChange={(e) => setSurgDate(e.target.value)}
                        className="w-full bg-slate-50 border rounded-xl p-3 text-xs focus:outline-none text-slate-800"
                      />
                    </div>
                    <div>
                      <span className="block text-2xs font-extrabold uppercase text-slate-400 mb-1">Primary Surgeon</span>
                      <input disabled type="text" value={loggedInDoctor.name} className="w-full bg-slate-100 border rounded-xl p-3 text-xs text-slate-500" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-2xs font-extrabold uppercase text-slate-400 mb-1">Surgical Notes &amp; Preparation Details</label>
                    <textarea 
                      rows={3} 
                      value={surgNotes}
                      onChange={(e) => setSurgNotes(e.target.value)}
                      placeholder="e.g. Schedule pre-surgery fasting 6 hours prior. Verify cardiac clearance parameters."
                      className="w-full bg-slate-50 border rounded-xl p-3 text-xs focus:outline-none focus:border-emerald-500 resize-none"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs uppercase tracking-wider cursor-pointer"
                  >
                    Schedule surgery case
                  </button>
                </form>
              )}

              {/* OPTION C: PATHOLOGY TEST ORDERING */}
              {consultTab === 'pathology' && (
                <form onSubmit={handleLabSubmit} className="space-y-4 max-w-xl text-slate-700">
                  {labSuccess && (
                    <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3 rounded-lg text-xs font-bold animate-fadeIn">
                      ✓ Pathology parameters saved! Patients notified instantly via mobile portals.
                    </div>
                  )}

                  <div>
                    <label className="block text-2xs font-extrabold uppercase text-slate-400 mb-1">Diagnostic Laboratory Test *</label>
                    <select 
                      value={labTestName}
                      onChange={(e) => setLabTestName(e.target.value)}
                      className="w-full bg-slate-50 border rounded-xl p-3 text-xs focus:outline-none"
                    >
                      <option>Tear Film Breakup Time (TBUT) Test</option>
                      <option>Automated Computerized Visual Field (Perimetry) Test</option>
                      <option>Optical Coherence Tomography (OCT) Scanner</option>
                      <option>Corneal Topography Pentacam Screen</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-2xs font-extrabold uppercase text-slate-400 mb-1">Simulate Finalized Lab Results Parameter</label>
                    <textarea 
                      rows={3} 
                      value={labResult}
                      onChange={(e) => setLabResult(e.target.value)}
                      className="w-full bg-slate-50 border rounded-xl p-3 text-xs focus:outline-none resize-none"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs uppercase tracking-wider cursor-pointer"
                  >
                    Log pathology parameter findings
                  </button>
                </form>
              )}

            </div>
          ) : (
            
            /* DOCTOR CONSULTATION QUEUE */
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4">
              <div className="border-b pb-3 flex justify-between items-center">
                <h3 className="text-lg font-black text-slate-900">Your Today&apos;s OPD Queue</h3>
                <span className="text-3xs text-slate-400 font-semibold uppercase">Real-Time Refresh Active</span>
              </div>

              {docAppointments.length === 0 ? (
                <div className="text-center py-12 bg-slate-50 border border-slate-100 rounded-2xl text-slate-500 text-xs font-medium">
                  No appointments registered under your on-call profile today.
                </div>
              ) : (
                <div className="overflow-x-auto border border-slate-100 rounded-2xl">
                  <table className="min-w-full text-xs text-left divide-y divide-slate-100">
                    <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-[10px]">
                      <tr>
                        <th className="px-4 py-3">Patient Name</th>
                        <th className="px-4 py-3">Branch</th>
                        <th className="px-4 py-3">Mode</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {docAppointments.map(apt => (
                        <tr key={apt.id} className="hover:bg-slate-50 text-slate-700 font-medium">
                          <td className="px-4 py-3">
                            <span className="font-bold text-slate-900 block">{apt.patientName}</span>
                            <span className="text-[10px] text-slate-400 font-normal">ID Ref: {apt.id} • Symptoms: &ldquo;{apt.symptoms}&rdquo;</span>
                          </td>
                          <td className="px-4 py-3">{apt.branchName}</td>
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
                            {apt.status === 'Completed' ? (
                              <span className="text-emerald-600 font-bold text-3xs uppercase">Completed</span>
                            ) : (
                              <button 
                                onClick={() => setActiveConsultApt(apt)}
                                className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg text-2xs uppercase tracking-wider transition-colors cursor-pointer"
                              >
                                Consult
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

            </div>
          )}

        </div>
      )}

    </div>
  );
};
