import type { Component, Staff, Donor, Hospital, Donation, BloodUnit, Screening, Recipient, Request, Issuance, AuditLog, BloodCompatibility } from '@/types/bbdms';

export const components: Component[] = [
  { component_id: 1, name: 'Whole Blood', shelf_life_days: 35, storage_temp_min: 2.0, storage_temp_max: 6.0, description: 'Unseparated blood, refrigerated. Rarely used directly today.' },
  { component_id: 2, name: 'Packed Red Blood Cells', shelf_life_days: 42, storage_temp_min: 2.0, storage_temp_max: 6.0, description: 'Red cells separated from plasma. Most commonly transfused component.' },
  { component_id: 3, name: 'Platelets', shelf_life_days: 5, storage_temp_min: 20.0, storage_temp_max: 24.0, description: 'Stored at room temperature with continuous agitation. Very short shelf life.' },
  { component_id: 4, name: 'Fresh Frozen Plasma', shelf_life_days: 365, storage_temp_min: -30.0, storage_temp_max: -25.0, description: 'Plasma frozen within 8 hours of collection. Stored below -25 degrees Celsius.' },
  { component_id: 5, name: 'Cryoprecipitate', shelf_life_days: 365, storage_temp_min: -30.0, storage_temp_max: -25.0, description: 'Cold-precipitated plasma fraction rich in clotting factors.' },
];

export const staff: Staff[] = [
  { staff_id: 1, full_name: 'Anita Sharma', role: 'ADMIN', contact: '+91-9876500001', login_id: 'asharma', hired_on: '2026-05-03', is_active: 'Y' },
  { staff_id: 2, full_name: 'Rahul Mehta', role: 'RECEPTION', contact: '+91-9876500002', login_id: 'rmehta', hired_on: '2026-05-03', is_active: 'Y' },
  { staff_id: 3, full_name: 'Priya Iyer', role: 'LAB', contact: '+91-9876500003', login_id: 'piyer', hired_on: '2026-05-03', is_active: 'Y' },
  { staff_id: 4, full_name: 'Vikram Singh', role: 'ISSUE', contact: '+91-9876500004', login_id: 'vsingh', hired_on: '2026-05-03', is_active: 'Y' },
  { staff_id: 5, full_name: 'Meera Nair', role: 'AUDITOR', contact: '+91-9876500005', login_id: 'mnair', hired_on: '2026-05-03', is_active: 'Y' },
];

export const donors: Donor[] = [
  { donor_id: 1, full_name: 'Arjun Kapoor', dob: '1990-03-15', gender: 'M', blood_group: 'O+', contact: '+91-9876510001', email: 'arjun.k@email.com', address: 'Mumbai, Maharashtra', last_donation_date: '2026-04-12', registered_on: '2025-01-10', is_active: 'Y' },
  { donor_id: 2, full_name: 'Sneha Patel', dob: '1995-07-22', gender: 'F', blood_group: 'A+', contact: '+91-9876510002', email: 'sneha.p@email.com', address: 'Ahmedabad, Gujarat', last_donation_date: '2026-04-01', registered_on: '2025-02-15', is_active: 'Y' },
  { donor_id: 3, full_name: 'Rohan Desai', dob: '1988-11-30', gender: 'M', blood_group: 'B+', contact: '+91-9876510003', email: 'rohan.d@email.com', address: 'Pune, Maharashtra', last_donation_date: '2026-04-05', registered_on: '2024-11-05', is_active: 'Y' },
  { donor_id: 4, full_name: 'Kavya Reddy', dob: '1992-05-10', gender: 'F', blood_group: 'AB+', contact: '+91-9876510004', email: 'kavya.r@email.com', address: 'Hyderabad, Telangana', last_donation_date: '2026-04-14', registered_on: '2025-03-20', is_active: 'Y' },
  { donor_id: 5, full_name: 'Aditya Joshi', dob: '1985-02-18', gender: 'M', blood_group: 'O-', contact: '+91-9876510005', email: 'aditya.j@email.com', address: 'Indore, Madhya Pradesh', last_donation_date: '2026-04-08', registered_on: '2024-09-12', is_active: 'Y' },
  { donor_id: 6, full_name: 'Pooja Verma', dob: '1998-09-05', gender: 'F', blood_group: 'A-', contact: '+91-9876510006', email: 'pooja.v@email.com', address: 'Jaipur, Rajasthan', last_donation_date: '2026-04-16', registered_on: '2025-05-01', is_active: 'Y' },
  { donor_id: 7, full_name: 'Karan Malhotra', dob: '1991-12-01', gender: 'M', blood_group: 'B-', contact: '+91-9876510007', email: 'karan.m@email.com', address: 'Delhi, NCR', last_donation_date: '2026-04-10', registered_on: '2024-12-18', is_active: 'Y' },
  { donor_id: 8, full_name: 'Riya Bhatt', dob: '1996-04-25', gender: 'F', blood_group: 'AB-', contact: '+91-9876510008', email: 'riya.b@email.com', address: 'Chandigarh', last_donation_date: '2026-04-18', registered_on: '2025-01-25', is_active: 'Y' },
  { donor_id: 9, full_name: 'Sameer Shah', dob: '1987-08-14', gender: 'M', blood_group: 'O+', contact: '+91-9876510009', email: 'sameer.s@email.com', address: 'Surat, Gujarat', last_donation_date: '2026-04-20', registered_on: '2024-10-08', is_active: 'Y' },
  { donor_id: 10, full_name: 'Tanvi Khanna', dob: '1993-06-20', gender: 'F', blood_group: 'A+', contact: '+91-9876510010', email: 'tanvi.k@email.com', address: 'Ludhiana, Punjab', last_donation_date: '2026-03-25', registered_on: '2025-04-12', is_active: 'Y' },
];

export const hospitals: Hospital[] = [
  { hospital_id: 1, name: 'Apollo Hospitals', address: '21 Greams Lane', city: 'Chennai', contact: '+91-4428290200', license_no: 'TN-DL-2018-04421', is_active: 'Y', registered_on: '2025-01-15' },
  { hospital_id: 2, name: 'Fortis Memorial', address: 'Sector 44, Gurgaon', city: 'Gurugram', contact: '+91-1244921021', license_no: 'HR-DL-2019-08832', is_active: 'Y', registered_on: '2025-02-10' },
  { hospital_id: 3, name: 'AIIMS New Delhi', address: 'Ansari Nagar', city: 'New Delhi', contact: '+91-1126588500', license_no: 'DL-DL-2017-01102', is_active: 'Y', registered_on: '2024-12-01' },
  { hospital_id: 4, name: 'PGIMER Chandigarh', address: 'Sector 12', city: 'Chandigarh', contact: '+91-1722755555', license_no: 'CH-DL-2016-00071', is_active: 'Y', registered_on: '2025-03-05' },
  { hospital_id: 5, name: 'Manipal Hospital', address: 'HAL Airport Road', city: 'Bengaluru', contact: '+91-8025023300', license_no: 'KA-DL-2020-12091', is_active: 'Y', registered_on: '2025-01-20' },
];

export const donations: Donation[] = [
  { donation_id: 1, donor_id: 1, staff_id: 2, donation_date: '2025-04-15', volume_ml: 350, notes: '' },
  { donation_id: 2, donor_id: 2, staff_id: 2, donation_date: '2025-05-10', volume_ml: 350, notes: '' },
  { donation_id: 3, donor_id: 3, staff_id: 2, donation_date: '2025-06-22', volume_ml: 450, notes: '' },
  { donation_id: 4, donor_id: 4, staff_id: 2, donation_date: '2025-08-05', volume_ml: 350, notes: '' },
  { donation_id: 5, donor_id: 5, staff_id: 2, donation_date: '2025-09-12', volume_ml: 450, notes: '' },
  { donation_id: 6, donor_id: 1, staff_id: 2, donation_date: '2025-10-20', volume_ml: 350, notes: '' },
  { donation_id: 7, donor_id: 6, staff_id: 2, donation_date: '2025-11-08', volume_ml: 350, notes: '' },
  { donation_id: 8, donor_id: 7, staff_id: 2, donation_date: '2025-12-15', volume_ml: 450, notes: '' },
  { donation_id: 9, donor_id: 8, staff_id: 2, donation_date: '2026-02-18', volume_ml: 350, notes: '' },
  { donation_id: 10, donor_id: 9, staff_id: 2, donation_date: '2026-03-05', volume_ml: 350, notes: '' },
  { donation_id: 11, donor_id: 10, staff_id: 2, donation_date: '2026-03-25', volume_ml: 450, notes: '' },
  { donation_id: 12, donor_id: 2, staff_id: 2, donation_date: '2026-04-01', volume_ml: 350, notes: '' },
  { donation_id: 13, donor_id: 3, staff_id: 2, donation_date: '2026-04-05', volume_ml: 350, notes: '' },
  { donation_id: 14, donor_id: 5, staff_id: 2, donation_date: '2026-04-08', volume_ml: 350, notes: '' },
  { donation_id: 15, donor_id: 7, staff_id: 2, donation_date: '2026-04-10', volume_ml: 350, notes: '' },
  { donation_id: 16, donor_id: 1, staff_id: 2, donation_date: '2026-04-12', volume_ml: 350, notes: '' },
  { donation_id: 17, donor_id: 4, staff_id: 2, donation_date: '2026-04-14', volume_ml: 350, notes: '' },
  { donation_id: 18, donor_id: 6, staff_id: 2, donation_date: '2026-04-16', volume_ml: 350, notes: '' },
  { donation_id: 19, donor_id: 8, staff_id: 2, donation_date: '2026-04-18', volume_ml: 350, notes: '' },
  { donation_id: 20, donor_id: 9, staff_id: 2, donation_date: '2026-04-20', volume_ml: 350, notes: '' },
];

export const bloodUnits: BloodUnit[] = [
  { unit_id: 1, donation_id: 1, component_id: 2, collection_date: '2025-04-15', expiry_date: '2025-05-27', status: 'EXPIRED', storage_location: 'Fridge-A-Shelf-2' },
  { unit_id: 2, donation_id: 2, component_id: 2, collection_date: '2025-05-10', expiry_date: '2025-06-21', status: 'EXPIRED', storage_location: 'Fridge-A-Shelf-3' },
  { unit_id: 3, donation_id: 3, component_id: 2, collection_date: '2025-06-22', expiry_date: '2025-08-03', status: 'EXPIRED', storage_location: 'Fridge-A-Shelf-4' },
  { unit_id: 4, donation_id: 4, component_id: 2, collection_date: '2025-08-05', expiry_date: '2025-09-16', status: 'EXPIRED', storage_location: 'Fridge-A-Shelf-1' },
  { unit_id: 5, donation_id: 5, component_id: 2, collection_date: '2025-09-12', expiry_date: '2025-10-24', status: 'EXPIRED', storage_location: 'Fridge-A-Shelf-2' },
  { unit_id: 6, donation_id: 6, component_id: 2, collection_date: '2025-10-20', expiry_date: '2025-12-01', status: 'EXPIRED', storage_location: 'Fridge-A-Shelf-3' },
  { unit_id: 7, donation_id: 7, component_id: 2, collection_date: '2025-11-08', expiry_date: '2025-12-20', status: 'EXPIRED', storage_location: 'Fridge-A-Shelf-4' },
  { unit_id: 8, donation_id: 8, component_id: 2, collection_date: '2025-12-15', expiry_date: '2026-01-26', status: 'EXPIRED', storage_location: 'Fridge-A-Shelf-1' },
  { unit_id: 9, donation_id: 9, component_id: 2, collection_date: '2026-02-18', expiry_date: '2026-04-01', status: 'EXPIRED', storage_location: 'Fridge-A-Shelf-2' },
  { unit_id: 10, donation_id: 10, component_id: 2, collection_date: '2026-03-05', expiry_date: '2026-04-16', status: 'EXPIRED', storage_location: 'Fridge-A-Shelf-3' },
  { unit_id: 11, donation_id: 11, component_id: 2, collection_date: '2026-03-25', expiry_date: '2026-05-06', status: 'AVAILABLE', storage_location: 'Fridge-A-Shelf-4' },
  { unit_id: 12, donation_id: 12, component_id: 2, collection_date: '2026-04-01', expiry_date: '2026-05-13', status: 'AVAILABLE', storage_location: 'Fridge-A-Shelf-1' },
  { unit_id: 13, donation_id: 3, component_id: 2, collection_date: '2025-06-22', expiry_date: '2025-08-03', status: 'ISSUED', storage_location: 'Fridge-A-Shelf-4' },
  { unit_id: 14, donation_id: 13, component_id: 2, collection_date: '2026-04-05', expiry_date: '2026-05-17', status: 'AVAILABLE', storage_location: 'Fridge-A-Shelf-2' },
  { unit_id: 15, donation_id: 14, component_id: 2, collection_date: '2026-04-08', expiry_date: '2026-05-20', status: 'AVAILABLE', storage_location: 'Fridge-A-Shelf-3' },
  { unit_id: 16, donation_id: 15, component_id: 2, collection_date: '2026-04-10', expiry_date: '2026-05-22', status: 'AVAILABLE', storage_location: 'Fridge-A-Shelf-4' },
  { unit_id: 17, donation_id: 16, component_id: 2, collection_date: '2026-04-12', expiry_date: '2026-05-24', status: 'AVAILABLE', storage_location: 'Fridge-A-Shelf-1' },
  { unit_id: 18, donation_id: 17, component_id: 2, collection_date: '2026-04-14', expiry_date: '2026-05-26', status: 'AVAILABLE', storage_location: 'Fridge-A-Shelf-2' },
  { unit_id: 19, donation_id: 18, component_id: 2, collection_date: '2026-04-16', expiry_date: '2026-05-28', status: 'AVAILABLE', storage_location: 'Fridge-A-Shelf-3' },
  { unit_id: 20, donation_id: 19, component_id: 2, collection_date: '2026-04-18', expiry_date: '2026-05-30', status: 'AVAILABLE', storage_location: 'Fridge-A-Shelf-4' },
  { unit_id: 21, donation_id: 20, component_id: 2, collection_date: '2026-04-20', expiry_date: '2026-06-01', status: 'AVAILABLE', storage_location: 'Fridge-A-Shelf-1' },
];

export const screenings: Screening[] = [
  { screening_id: 1, unit_id: 1, hiv: 'NEGATIVE', hbv: 'NEGATIVE', hcv: 'NEGATIVE', syphilis: 'NEGATIVE', malaria: 'NEGATIVE', tested_on: '2025-04-16', tested_by: 3 },
  { screening_id: 2, unit_id: 2, hiv: 'NEGATIVE', hbv: 'NEGATIVE', hcv: 'NEGATIVE', syphilis: 'NEGATIVE', malaria: 'NEGATIVE', tested_on: '2025-05-11', tested_by: 3 },
  { screening_id: 3, unit_id: 3, hiv: 'NEGATIVE', hbv: 'NEGATIVE', hcv: 'NEGATIVE', syphilis: 'NEGATIVE', malaria: 'NEGATIVE', tested_on: '2025-06-23', tested_by: 3 },
  { screening_id: 4, unit_id: 4, hiv: 'NEGATIVE', hbv: 'NEGATIVE', hcv: 'NEGATIVE', syphilis: 'NEGATIVE', malaria: 'NEGATIVE', tested_on: '2025-08-06', tested_by: 3 },
  { screening_id: 5, unit_id: 5, hiv: 'NEGATIVE', hbv: 'NEGATIVE', hcv: 'NEGATIVE', syphilis: 'NEGATIVE', malaria: 'NEGATIVE', tested_on: '2025-09-13', tested_by: 3 },
  { screening_id: 6, unit_id: 6, hiv: 'NEGATIVE', hbv: 'NEGATIVE', hcv: 'NEGATIVE', syphilis: 'NEGATIVE', malaria: 'NEGATIVE', tested_on: '2025-10-21', tested_by: 3 },
  { screening_id: 7, unit_id: 7, hiv: 'NEGATIVE', hbv: 'NEGATIVE', hcv: 'NEGATIVE', syphilis: 'NEGATIVE', malaria: 'NEGATIVE', tested_on: '2025-11-09', tested_by: 3 },
  { screening_id: 8, unit_id: 8, hiv: 'NEGATIVE', hbv: 'NEGATIVE', hcv: 'NEGATIVE', syphilis: 'NEGATIVE', malaria: 'NEGATIVE', tested_on: '2025-12-16', tested_by: 3 },
  { screening_id: 9, unit_id: 9, hiv: 'NEGATIVE', hbv: 'NEGATIVE', hcv: 'NEGATIVE', syphilis: 'NEGATIVE', malaria: 'NEGATIVE', tested_on: '2026-02-19', tested_by: 3 },
  { screening_id: 10, unit_id: 10, hiv: 'NEGATIVE', hbv: 'NEGATIVE', hcv: 'NEGATIVE', syphilis: 'NEGATIVE', malaria: 'NEGATIVE', tested_on: '2026-03-06', tested_by: 3 },
  { screening_id: 11, unit_id: 11, hiv: 'NEGATIVE', hbv: 'NEGATIVE', hcv: 'NEGATIVE', syphilis: 'NEGATIVE', malaria: 'NEGATIVE', tested_on: '2026-03-26', tested_by: 3 },
  { screening_id: 12, unit_id: 12, hiv: 'NEGATIVE', hbv: 'NEGATIVE', hcv: 'NEGATIVE', syphilis: 'NEGATIVE', malaria: 'NEGATIVE', tested_on: '2026-04-02', tested_by: 3 },
  { screening_id: 13, unit_id: 13, hiv: 'NEGATIVE', hbv: 'NEGATIVE', hcv: 'NEGATIVE', syphilis: 'NEGATIVE', malaria: 'NEGATIVE', tested_on: '2025-06-23', tested_by: 3 },
  { screening_id: 14, unit_id: 14, hiv: 'NEGATIVE', hbv: 'NEGATIVE', hcv: 'NEGATIVE', syphilis: 'NEGATIVE', malaria: 'NEGATIVE', tested_on: '2026-04-06', tested_by: 3 },
  { screening_id: 15, unit_id: 15, hiv: 'NEGATIVE', hbv: 'NEGATIVE', hcv: 'NEGATIVE', syphilis: 'NEGATIVE', malaria: 'NEGATIVE', tested_on: '2026-04-09', tested_by: 3 },
  { screening_id: 16, unit_id: 16, hiv: 'NEGATIVE', hbv: 'NEGATIVE', hcv: 'NEGATIVE', syphilis: 'NEGATIVE', malaria: 'NEGATIVE', tested_on: '2026-04-11', tested_by: 3 },
  { screening_id: 17, unit_id: 17, hiv: 'NEGATIVE', hbv: 'NEGATIVE', hcv: 'NEGATIVE', syphilis: 'NEGATIVE', malaria: 'NEGATIVE', tested_on: '2026-04-13', tested_by: 3 },
  { screening_id: 18, unit_id: 18, hiv: 'NEGATIVE', hbv: 'NEGATIVE', hcv: 'NEGATIVE', syphilis: 'NEGATIVE', malaria: 'NEGATIVE', tested_on: '2026-04-15', tested_by: 3 },
  { screening_id: 19, unit_id: 19, hiv: 'NEGATIVE', hbv: 'NEGATIVE', hcv: 'NEGATIVE', syphilis: 'NEGATIVE', malaria: 'NEGATIVE', tested_on: '2026-04-17', tested_by: 3 },
  { screening_id: 20, unit_id: 20, hiv: 'NEGATIVE', hbv: 'NEGATIVE', hcv: 'NEGATIVE', syphilis: 'NEGATIVE', malaria: 'NEGATIVE', tested_on: '2026-04-19', tested_by: 3 },
  { screening_id: 21, unit_id: 21, hiv: 'NEGATIVE', hbv: 'NEGATIVE', hcv: 'NEGATIVE', syphilis: 'NEGATIVE', malaria: 'NEGATIVE', tested_on: '2026-04-21', tested_by: 3 },
];

export const recipients: Recipient[] = [
  { recipient_id: 1, full_name: 'Patient Ramesh', dob: '1965-08-12', gender: 'M', blood_group: 'O+', hospital_id: 1, contact: '+91-9876520001', registered_on: '2026-04-20' },
  { recipient_id: 2, full_name: 'Patient Lakshmi', dob: '1972-03-22', gender: 'F', blood_group: 'A+', hospital_id: 1, contact: '+91-9876520002', registered_on: '2026-04-20' },
  { recipient_id: 3, full_name: 'Patient Suresh', dob: '1955-11-04', gender: 'M', blood_group: 'B+', hospital_id: 2, contact: '+91-9876520003', registered_on: '2026-04-21' },
  { recipient_id: 4, full_name: 'Patient Geeta', dob: '1980-06-30', gender: 'F', blood_group: 'AB+', hospital_id: 3, contact: '+91-9876520004', registered_on: '2026-04-21' },
  { recipient_id: 5, full_name: 'Patient Anil', dob: '1962-09-18', gender: 'M', blood_group: 'O-', hospital_id: 4, contact: '+91-9876520005', registered_on: '2026-04-22' },
  { recipient_id: 6, full_name: 'Patient Maya', dob: '1985-12-10', gender: 'F', blood_group: 'A-', hospital_id: 5, contact: '+91-9876520006', registered_on: '2026-04-22' },
];

export const requests: Request[] = [
  { request_id: 1, recipient_id: 1, component_id: 2, units_needed: 2, urgency: 'ROUTINE', request_date: '2026-04-22', status: 'OPEN' },
  { request_id: 2, recipient_id: 2, component_id: 2, units_needed: 1, urgency: 'URGENT', request_date: '2026-04-23', status: 'OPEN' },
  { request_id: 3, recipient_id: 3, component_id: 2, units_needed: 1, urgency: 'EMERGENCY', request_date: '2026-04-24', status: 'OPEN' },
  { request_id: 4, recipient_id: 4, component_id: 2, units_needed: 1, urgency: 'ROUTINE', request_date: '2026-04-24', status: 'OPEN' },
  { request_id: 5, recipient_id: 5, component_id: 2, units_needed: 1, urgency: 'URGENT', request_date: '2026-04-25', status: 'OPEN' },
];

export const issuances: Issuance[] = [
  { issuance_id: 1, request_id: 1, unit_id: 13, issued_on: '2026-04-28 10:30:00', issued_by: 5, notes: 'First issuance - demo' },
];

export const auditLogs: AuditLog[] = [
  { audit_id: 1, table_name: 'blood_unit', op_type: 'UPDATE', record_pk: '13', old_value: 'AVAILABLE', new_value: 'ISSUED', changed_by: 'BBDMS', changed_at: '2026-04-28 10:30:00' },
  { audit_id: 2, table_name: 'issuance', op_type: 'INSERT', record_pk: '1', old_value: null, new_value: 'Unit 13 issued for request 1', changed_by: 'BBDMS', changed_at: '2026-04-28 10:30:00' },
];

export const bloodCompatibility: BloodCompatibility[] = [
  { recipient_group: 'O+', donor_group: 'O+' }, { recipient_group: 'O+', donor_group: 'O-' },
  { recipient_group: 'O+', donor_group: 'A+' }, { recipient_group: 'O+', donor_group: 'A-' },
  { recipient_group: 'O+', donor_group: 'B+' }, { recipient_group: 'O+', donor_group: 'B-' },
  { recipient_group: 'O+', donor_group: 'AB+' }, { recipient_group: 'O+', donor_group: 'AB-' },
  { recipient_group: 'O-', donor_group: 'O-' },
  { recipient_group: 'A+', donor_group: 'A+' }, { recipient_group: 'A+', donor_group: 'A-' },
  { recipient_group: 'A+', donor_group: 'O+' }, { recipient_group: 'A+', donor_group: 'O-' },
  { recipient_group: 'A-', donor_group: 'A-' }, { recipient_group: 'A-', donor_group: 'O-' },
  { recipient_group: 'B+', donor_group: 'B+' }, { recipient_group: 'B+', donor_group: 'B-' },
  { recipient_group: 'B+', donor_group: 'O+' }, { recipient_group: 'B+', donor_group: 'O-' },
  { recipient_group: 'B-', donor_group: 'B-' }, { recipient_group: 'B-', donor_group: 'O-' },
  { recipient_group: 'AB+', donor_group: 'AB+' }, { recipient_group: 'AB+', donor_group: 'AB-' },
  { recipient_group: 'AB+', donor_group: 'A+' }, { recipient_group: 'AB+', donor_group: 'A-' },
  { recipient_group: 'AB+', donor_group: 'B+' }, { recipient_group: 'AB+', donor_group: 'B-' },
  { recipient_group: 'AB+', donor_group: 'O+' }, { recipient_group: 'AB+', donor_group: 'O-' },
  { recipient_group: 'AB-', donor_group: 'AB-' }, { recipient_group: 'AB-', donor_group: 'A-' },
  { recipient_group: 'AB-', donor_group: 'B-' }, { recipient_group: 'AB-', donor_group: 'O-' },
];

export function getCompatibleGroups(recipientGroup: string): string[] {
  return bloodCompatibility
    .filter(bc => bc.recipient_group === recipientGroup)
    .map(bc => bc.donor_group);
}

export function calcExpiryDate(componentId: number, collectionDate: string): string {
  const comp = components.find(c => c.component_id === componentId);
  if (!comp) return '';
  const d = new Date(collectionDate);
  d.setDate(d.getDate() + comp.shelf_life_days);
  return d.toISOString().split('T')[0];
}

export function donorEligible(donor: Donor): boolean {
  if (!donor.last_donation_date) return true;
  const lastDonation = new Date(donor.last_donation_date);
  const today = new Date('2026-05-03');
  const diffTime = today.getTime() - lastDonation.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  return diffDays >= 90;
}
