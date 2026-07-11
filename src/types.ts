/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type AppointmentStatus = 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled' | 'Rescheduled';

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  experience: number; // in years
  qualification: string;
  availability: string[]; // e.g., ["Mon 9:00 - 13:00", "Wed 14:00 - 18:00"]
  image: string;
  branchId: string;
  rating: number;
}

export interface Branch {
  id: string;
  name: string;
  address: string;
  city: string;
  phone: string;
  email: string;
  coordinates: { lat: number; lng: number };
}

export interface Appointment {
  id: string;
  patientName: string;
  mobileNumber: string;
  email: string;
  doctorId: string;
  doctorName: string;
  department: string;
  branchId: string;
  branchName: string;
  date: string;
  timeSlot: string;
  symptoms: string;
  status: AppointmentStatus;
  consultationType: 'In-Person' | 'Video' | 'Audio' | 'Chat';
  meetingLink?: string;
  notes?: string;
  followUpDate?: string;
}

export interface PrescriptionItem {
  medicine: string;
  dosage: string;
  duration: string;
  instructions: string;
}

export interface Prescription {
  id: string;
  appointmentId: string;
  patientName: string;
  patientEmail: string;
  doctorName: string;
  date: string;
  diagnosis: string;
  medicines: PrescriptionItem[];
}

export interface LabReport {
  id: string;
  patientName: string;
  patientEmail: string;
  testName: string;
  date: string;
  result: string;
  status: 'Pending' | 'Finalized';
  fileUrl?: string;
}

export interface EMR {
  id: string;
  patientName: string;
  patientEmail: string;
  patientMobile: string;
  dob: string;
  gender: string;
  medicalHistory: string;
  allergies: string;
  diagnoses: { date: string; title: string; doctorName: string; notes: string }[];
  prescriptions: Prescription[];
  labReports: LabReport[];
  surgeryReports: SurgeryRecord[];
  uploadedDocuments: { name: string; date: string; type: string; url: string }[];
}

export interface SurgeryRecord {
  id: string; // Surgery Number
  patientName: string;
  patientEmail: string;
  surgeonName: string;
  procedure: string;
  date: string;
  notes: string;
  status: 'Scheduled' | 'Completed' | 'Cancelled';
}

export interface OpticalProduct {
  id: string;
  name: string;
  category: 'Frames' | 'Sunglasses' | 'Contact Lenses' | 'Lens Solutions';
  brand: string;
  price: number;
  stock: number;
  image: string;
  description: string;
}

export interface InvoiceItem {
  description: string;
  amount: number;
  quantity: number;
}

export interface Invoice {
  id: string;
  patientName: string;
  patientEmail: string;
  date: string;
  paymentMode: 'Cash' | 'UPI' | 'Credit Card' | 'Debit Card' | 'Net Banking';
  items: InvoiceItem[];
  subtotal: number;
  gstAmount: number; // 18% GST standard
  total: number;
  status: 'Paid' | 'Refunded';
}

export interface InsuranceClaim {
  id: string;
  patientName: string;
  policyNumber: string;
  insuranceCompany: string;
  claimAmount: number;
  diagnosis: string;
  status: 'Initiated' | 'In Progress' | 'Approved' | 'Rejected';
  approvedAmount?: number;
  remarks?: string;
}

export interface HealthCamp {
  id: string;
  title: string;
  location: string;
  date: string;
  time: string;
  description: string;
  status: 'Upcoming' | 'Completed';
  participantsCount: number;
}

export interface CampParticipant {
  id: string;
  campId: string;
  campTitle: string;
  name: string;
  age: number;
  mobile: string;
  symptoms: string;
}

export interface JobOpening {
  id: string;
  title: string;
  department: string;
  experienceRequired: string;
  location: string;
  description: string;
  status: 'Open' | 'Closed';
}

export interface JobApplicant {
  id: string;
  jobId: string;
  jobTitle: string;
  name: string;
  email: string;
  mobile: string;
  resumeName: string;
  appliedDate: string;
  status: 'Applied' | 'Reviewing' | 'Shortlisted' | 'Rejected';
}

export interface BlogArticle {
  id: string;
  title: string;
  category: 'Eye Care Tips' | 'Hospital News' | 'Awareness Programs';
  summary: string;
  content: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  type: 'Photo' | 'Video' | 'Event';
  url: string;
  category: string;
}
