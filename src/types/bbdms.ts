export interface Component {
  component_id: number;
  name: string;
  shelf_life_days: number;
  storage_temp_min: number;
  storage_temp_max: number;
  description: string;
}

export interface Staff {
  staff_id: number;
  full_name: string;
  role: 'ADMIN' | 'RECEPTION' | 'LAB' | 'ISSUE' | 'AUDITOR';
  contact: string;
  login_id: string;
  hired_on: string;
  is_active: 'Y' | 'N';
}

export interface Donor {
  donor_id: number;
  full_name: string;
  dob: string;
  gender: 'M' | 'F' | 'O';
  blood_group: string;
  contact: string;
  email: string;
  address: string;
  last_donation_date: string | null;
  registered_on: string;
  is_active: 'Y' | 'N';
}

export interface Hospital {
  hospital_id: number;
  name: string;
  address: string;
  city: string;
  contact: string;
  license_no: string;
  is_active: 'Y' | 'N';
  registered_on: string;
}

export interface Donation {
  donation_id: number;
  donor_id: number;
  staff_id: number;
  donation_date: string;
  volume_ml: number;
  notes: string;
}

export interface BloodUnit {
  unit_id: number;
  donation_id: number;
  component_id: number;
  collection_date: string;
  expiry_date: string;
  status: 'QUARANTINE' | 'AVAILABLE' | 'RESERVED' | 'ISSUED' | 'EXPIRED' | 'DISCARDED';
  storage_location: string;
}

export interface Screening {
  screening_id: number;
  unit_id: number;
  hiv: 'NEGATIVE' | 'POSITIVE' | 'PENDING';
  hbv: 'NEGATIVE' | 'POSITIVE' | 'PENDING';
  hcv: 'NEGATIVE' | 'POSITIVE' | 'PENDING';
  syphilis: 'NEGATIVE' | 'POSITIVE' | 'PENDING';
  malaria: 'NEGATIVE' | 'POSITIVE' | 'PENDING';
  tested_on: string;
  tested_by: number;
}

export interface Recipient {
  recipient_id: number;
  full_name: string;
  dob: string;
  gender: 'M' | 'F' | 'O';
  blood_group: string;
  hospital_id: number;
  contact: string;
  registered_on: string;
}

export interface Request {
  request_id: number;
  recipient_id: number;
  component_id: number;
  units_needed: number;
  urgency: 'ROUTINE' | 'URGENT' | 'EMERGENCY';
  request_date: string;
  status: 'OPEN' | 'PARTIAL' | 'FULFILLED' | 'CANCELLED';
}

export interface Issuance {
  issuance_id: number;
  request_id: number;
  unit_id: number;
  issued_on: string;
  issued_by: number;
  notes: string;
}

export interface AuditLog {
  audit_id: number;
  table_name: string;
  op_type: 'INSERT' | 'UPDATE' | 'DELETE' | 'ERROR';
  record_pk: string;
  old_value: string | null;
  new_value: string | null;
  changed_by: string;
  changed_at: string;
}

export interface BloodCompatibility {
  recipient_group: string;
  donor_group: string;
}
