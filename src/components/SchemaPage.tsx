import { useState } from 'react';
import { Table2, Key, Link2, Zap, FileCode2, Shield, Eye } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface TableDef {
  name: string;
  pk: string;
  cols: { name: string; type: string; pk?: boolean; fk?: string; unique?: boolean; notNull?: boolean; default?: string }[];
  checks: string[];
  rows: number;
  description: string;
}

const tables: TableDef[] = [
  {
    name: 'component',
    pk: 'component_id',
    cols: [
      { name: 'component_id', type: 'NUMBER', pk: true },
      { name: 'name', type: 'VARCHAR2(50)', notNull: true },
      { name: 'shelf_life_days', type: 'NUMBER(4)', notNull: true },
      { name: 'storage_temp_min', type: 'NUMBER(4,1)', notNull: true },
      { name: 'storage_temp_max', type: 'NUMBER(4,1)', notNull: true },
      { name: 'description', type: 'VARCHAR2(200)' },
    ],
    checks: ['chk_component_shelf', 'chk_component_temp'],
    rows: 5,
    description: 'Blood component master data (Whole Blood, PRBC, Platelets, FFP, Cryoprecipitate)',
  },
  {
    name: 'staff',
    pk: 'staff_id',
    cols: [
      { name: 'staff_id', type: 'NUMBER(5)', pk: true },
      { name: 'full_name', type: 'VARCHAR2(100)', notNull: true },
      { name: 'role', type: 'VARCHAR2(20)', notNull: true },
      { name: 'contact', type: 'VARCHAR2(20)' },
      { name: 'login_id', type: 'VARCHAR2(30)', unique: true, notNull: true },
      { name: 'hired_on', type: 'DATE', default: 'SYSDATE', notNull: true },
      { name: 'is_active', type: 'CHAR(1)', default: "'Y'", notNull: true },
    ],
    checks: ['chk_staff_role', 'chk_staff_active'],
    rows: 5,
    description: 'System users with role-based access (ADMIN, RECEPTION, LAB, ISSUE, AUDITOR)',
  },
  {
    name: 'donor',
    pk: 'donor_id',
    cols: [
      { name: 'donor_id', type: 'NUMBER(7)', pk: true },
      { name: 'full_name', type: 'VARCHAR2(100)', notNull: true },
      { name: 'dob', type: 'DATE', notNull: true },
      { name: 'gender', type: 'CHAR(1)', notNull: true },
      { name: 'blood_group', type: 'VARCHAR2(3)', notNull: true },
      { name: 'contact', type: 'VARCHAR2(20)', notNull: true },
      { name: 'email', type: 'VARCHAR2(100)' },
      { name: 'address', type: 'VARCHAR2(300)' },
      { name: 'last_donation_date', type: 'DATE' },
      { name: 'registered_on', type: 'DATE', default: 'SYSDATE', notNull: true },
      { name: 'is_active', type: 'CHAR(1)', default: "'Y'", notNull: true },
    ],
    checks: ['chk_donor_gender', 'chk_donor_blood_group', 'chk_donor_age'],
    rows: 10,
    description: 'Registered blood donors with blood group and donation history',
  },
  {
    name: 'hospital',
    pk: 'hospital_id',
    cols: [
      { name: 'hospital_id', type: 'NUMBER(5)', pk: true },
      { name: 'name', type: 'VARCHAR2(150)', notNull: true },
      { name: 'address', type: 'VARCHAR2(300)', notNull: true },
      { name: 'city', type: 'VARCHAR2(50)', notNull: true },
      { name: 'contact', type: 'VARCHAR2(20)', notNull: true },
      { name: 'license_no', type: 'VARCHAR2(30)', unique: true, notNull: true },
      { name: 'is_active', type: 'CHAR(1)', default: "'Y'", notNull: true },
      { name: 'registered_on', type: 'DATE', default: 'SYSDATE', notNull: true },
    ],
    checks: ['chk_hospital_active'],
    rows: 5,
    description: 'Partner hospitals requesting blood units',
  },
  {
    name: 'donation',
    pk: 'donation_id',
    cols: [
      { name: 'donation_id', type: 'NUMBER(8)', pk: true },
      { name: 'donor_id', type: 'NUMBER(7)', fk: 'donor', notNull: true },
      { name: 'staff_id', type: 'NUMBER(5)', fk: 'staff', notNull: true },
      { name: 'donation_date', type: 'DATE', default: 'SYSDATE', notNull: true },
      { name: 'volume_ml', type: 'NUMBER(4)', notNull: true },
      { name: 'notes', type: 'VARCHAR2(300)' },
    ],
    checks: ['chk_donation_volume'],
    rows: 20,
    description: 'Individual donation events linked to donor and staff',
  },
  {
    name: 'blood_unit',
    pk: 'unit_id',
    cols: [
      { name: 'unit_id', type: 'NUMBER(9)', pk: true },
      { name: 'donation_id', type: 'NUMBER(8)', fk: 'donation', notNull: true },
      { name: 'component_id', type: 'NUMBER(3)', fk: 'component', notNull: true },
      { name: 'collection_date', type: 'DATE', default: 'SYSDATE', notNull: true },
      { name: 'expiry_date', type: 'DATE', notNull: true },
      { name: 'status', type: 'VARCHAR2(15)', default: "'QUARANTINE'", notNull: true },
      { name: 'storage_location', type: 'VARCHAR2(50)' },
    ],
    checks: ['chk_unit_status', 'chk_unit_expiry'],
    rows: 21,
    description: 'Individual blood units with status tracking (QUARANTINE → AVAILABLE → ISSUED → EXPIRED)',
  },
  {
    name: 'screening',
    pk: 'screening_id',
    cols: [
      { name: 'screening_id', type: 'NUMBER(9)', pk: true },
      { name: 'unit_id', type: 'NUMBER(9)', fk: 'blood_unit', unique: true, notNull: true },
      { name: 'hiv', type: 'VARCHAR2(10)', notNull: true },
      { name: 'hbv', type: 'VARCHAR2(10)', notNull: true },
      { name: 'hcv', type: 'VARCHAR2(10)', notNull: true },
      { name: 'syphilis', type: 'VARCHAR2(10)', notNull: true },
      { name: 'malaria', type: 'VARCHAR2(10)', notNull: true },
      { name: 'tested_on', type: 'DATE', default: 'SYSDATE', notNull: true },
      { name: 'tested_by', type: 'NUMBER(5)', fk: 'staff', notNull: true },
    ],
    checks: ['chk_screen_hiv', 'chk_screen_hbv', 'chk_screen_hcv', 'chk_screen_syphilis', 'chk_screen_malaria'],
    rows: 21,
    description: '1-to-1 screening results for each unit (5 disease tests)',
  },
  {
    name: 'recipient',
    pk: 'recipient_id',
    cols: [
      { name: 'recipient_id', type: 'NUMBER(7)', pk: true },
      { name: 'full_name', type: 'VARCHAR2(100)', notNull: true },
      { name: 'dob', type: 'DATE', notNull: true },
      { name: 'gender', type: 'CHAR(1)', notNull: true },
      { name: 'blood_group', type: 'VARCHAR2(3)', notNull: true },
      { name: 'hospital_id', type: 'NUMBER(5)', fk: 'hospital', notNull: true },
      { name: 'contact', type: 'VARCHAR2(20)' },
      { name: 'registered_on', type: 'DATE', default: 'SYSDATE', notNull: true },
    ],
    checks: ['chk_recipient_gender', 'chk_recipient_bg'],
    rows: 6,
    description: 'Patients receiving blood, linked to hospital',
  },
  {
    name: 'request',
    pk: 'request_id',
    cols: [
      { name: 'request_id', type: 'NUMBER(8)', pk: true },
      { name: 'recipient_id', type: 'NUMBER(7)', fk: 'recipient', notNull: true },
      { name: 'component_id', type: 'NUMBER(3)', fk: 'component', notNull: true },
      { name: 'units_needed', type: 'NUMBER(3)', notNull: true },
      { name: 'urgency', type: 'VARCHAR2(10)', default: "'ROUTINE'", notNull: true },
      { name: 'request_date', type: 'DATE', default: 'SYSDATE', notNull: true },
      { name: 'status', type: 'VARCHAR2(15)', default: "'OPEN'", notNull: true },
    ],
    checks: ['chk_request_units', 'chk_request_urgency', 'chk_request_status'],
    rows: 5,
    description: 'Hospital requests for blood units with urgency level',
  },
  {
    name: 'issuance',
    pk: 'issuance_id',
    cols: [
      { name: 'issuance_id', type: 'NUMBER(9)', pk: true },
      { name: 'request_id', type: 'NUMBER(8)', fk: 'request', notNull: true },
      { name: 'unit_id', type: 'NUMBER(9)', fk: 'blood_unit', unique: true, notNull: true },
      { name: 'issued_on', type: 'DATE', default: 'SYSDATE', notNull: true },
      { name: 'issued_by', type: 'NUMBER(5)', fk: 'staff', notNull: true },
      { name: 'notes', type: 'VARCHAR2(200)' },
    ],
    checks: [],
    rows: 1,
    description: 'Atomic issuance of one unit against one request with row-level locking',
  },
  {
    name: 'audit_log',
    pk: 'audit_id',
    cols: [
      { name: 'audit_id', type: 'NUMBER(10)', pk: true },
      { name: 'table_name', type: 'VARCHAR2(30)', notNull: true },
      { name: 'op_type', type: 'VARCHAR2(10)', notNull: true },
      { name: 'record_pk', type: 'VARCHAR2(50)' },
      { name: 'old_value', type: 'VARCHAR2(500)' },
      { name: 'new_value', type: 'VARCHAR2(500)' },
      { name: 'changed_by', type: 'VARCHAR2(30)', default: 'USER', notNull: true },
      { name: 'changed_at', type: 'TIMESTAMP', default: 'SYSTIMESTAMP', notNull: true },
    ],
    checks: ['chk_audit_op'],
    rows: 2,
    description: 'Trigger-populated audit trail for donor, blood_unit, and issuance changes',
  },
];

const relationships = [
  { from: 'donor', to: 'donation', type: '1:N', label: 'donor_id' },
  { from: 'staff', to: 'donation', type: '1:N', label: 'staff_id' },
  { from: 'donation', to: 'blood_unit', type: '1:N', label: 'donation_id' },
  { from: 'component', to: 'blood_unit', type: '1:N', label: 'component_id' },
  { from: 'blood_unit', to: 'screening', type: '1:1', label: 'unit_id (UNIQUE)' },
  { from: 'staff', to: 'screening', type: '1:N', label: 'tested_by' },
  { from: 'hospital', to: 'recipient', type: '1:N', label: 'hospital_id' },
  { from: 'recipient', to: 'request', type: '1:N', label: 'recipient_id' },
  { from: 'component', to: 'request', type: '1:N', label: 'component_id' },
  { from: 'request', to: 'issuance', type: '1:N', label: 'request_id' },
  { from: 'blood_unit', to: 'issuance', type: '1:1', label: 'unit_id (UNIQUE)' },
  { from: 'staff', to: 'issuance', type: '1:N', label: 'issued_by' },
];

const plsqlObjects = [
  {
    name: 'calc_expiry_date',
    type: 'Function',
    description: 'Computes expiry date from component shelf life and collection date',
    signature: 'calc_expiry_date(p_component_id IN NUMBER, p_collection_date IN DATE) RETURN DATE',
  },
  {
    name: 'donor_eligible',
    type: 'Function',
    description: 'Checks if donor is past 90-day deferral window. Returns VARCHAR2 TRUE/FALSE.',
    signature: 'donor_eligible(p_donor_id IN NUMBER) RETURN VARCHAR2',
  },
  {
    name: 'get_compatible_groups',
    type: 'Function',
    description: 'Returns comma-separated list of donor groups compatible with recipient group via blood_compatibility table',
    signature: 'get_compatible_groups(p_recipient_group IN VARCHAR2) RETURN VARCHAR2',
  },
  {
    name: 'register_donor',
    type: 'Procedure',
    description: 'Validates age (18-65), blood group, gender and inserts new donor atomically',
    signature: 'register_donor(p_full_name, p_dob, p_gender, p_blood_group, p_contact, p_email, p_address, p_donor_id OUT)',
  },
  {
    name: 'issue_unit',
    type: 'Procedure',
    description: 'Central atomic issuance: locks unit with FOR UPDATE NOWAIT, checks status, validates ABO/Rh compatibility, inserts issuance, updates status, writes audit, COMMIT',
    signature: 'issue_unit(p_request_id IN NUMBER, p_unit_id IN NUMBER, p_staff_id IN NUMBER)',
  },
  {
    name: 'trg_donation_eligibility',
    type: 'Trigger',
    description: 'BEFORE INSERT on donation: rejects donation within 90-day deferral window (ORA-20020)',
  },
  {
    name: 'trg_unit_release',
    type: 'Trigger',
    description: 'AFTER UPDATE on screening: auto-flips unit from QUARANTINE to AVAILABLE when all 5 tests are NEGATIVE',
  },
  {
    name: 'trg_audit_donor',
    type: 'Trigger',
    description: 'AFTER INSERT/UPDATE on donor: writes audit_log row with before/after name values',
  },
  {
    name: 'trg_audit_unit',
    type: 'Trigger',
    description: 'AFTER INSERT/UPDATE on blood_unit: writes audit_log row with status changes',
  },
  {
    name: 'trg_audit_issuance',
    type: 'Trigger',
    description: 'AFTER INSERT on issuance: writes audit_log row with issuance details',
  },
];

export default function SchemaPage() {
  const [selectedTable, setSelectedTable] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <Tabs defaultValue="tables">
        <TabsList className="bg-white border">
          <TabsTrigger value="tables">Schema Tables</TabsTrigger>
          <TabsTrigger value="er">Relationships</TabsTrigger>
          <TabsTrigger value="plsql">PL/SQL Objects</TabsTrigger>
        </TabsList>

        <TabsContent value="tables" className="mt-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tables.map(t => (
              <Card key={t.name} className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => setSelectedTable(selectedTable === t.name ? null : t.name)}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
                        <Table2 className="w-4 h-4 text-slate-600" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-slate-900">{t.name}</h3>
                        <p className="text-xs text-slate-500">{t.rows} rows</p>
                      </div>
                    </div>
                    <div className="flex gap-1.5">
                      <Badge variant="outline" className="text-[10px] flex items-center gap-1">
                        <Key className="w-3 h-3" /> {t.pk}
                      </Badge>
                      {t.checks.length > 0 && (
                        <Badge variant="outline" className="text-[10px] flex items-center gap-1">
                          <Shield className="w-3 h-3" /> {t.checks.length} checks
                        </Badge>
                      )}
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 mt-2">{t.description}</p>

                  {selectedTable === t.name && (
                    <div className="mt-3 pt-3 border-t border-slate-100">
                      <table className="w-full text-xs">
                        <thead>
                          <tr className="text-left text-slate-500">
                            <th className="pb-1.5 font-medium">Column</th>
                            <th className="pb-1.5 font-medium">Type</th>
                            <th className="pb-1.5 font-medium">Constraints</th>
                          </tr>
                        </thead>
                        <tbody>
                          {t.cols.map(c => (
                            <tr key={c.name} className="border-t border-slate-50">
                              <td className="py-1.5 font-medium text-slate-900">
                                {c.name}
                                {c.pk && <span className="ml-1 text-[10px] text-red-600">(PK)</span>}
                                {c.fk && <span className="ml-1 text-[10px] text-blue-600">(FK→{c.fk})</span>}
                                {c.unique && <span className="ml-1 text-[10px] text-purple-600">(UQ)</span>}
                              </td>
                              <td className="py-1.5 text-slate-600">{c.type}</td>
                              <td className="py-1.5">
                                <div className="flex gap-1">
                                  {c.notNull && <Badge className="text-[9px] bg-slate-100 text-slate-600">NOT NULL</Badge>}
                                  {c.default && <Badge className="text-[9px] bg-amber-50 text-amber-700">DEFAULT {c.default}</Badge>}
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="er" className="mt-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                <Link2 className="w-5 h-5 text-blue-600" />
                Entity Relationships
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {relationships.map((rel, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                    <Badge className="bg-slate-800 text-white text-xs font-mono">{rel.from}</Badge>
                    <div className="flex items-center gap-1 text-sm text-slate-500">
                      <span className="font-semibold text-slate-700">{rel.type}</span>
                      <span className="text-xs">({rel.label})</span>
                    </div>
                    <Badge className="bg-slate-800 text-white text-xs font-mono">{rel.to}</Badge>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-amber-50 rounded-lg border border-amber-200">
                <p className="text-sm font-medium text-amber-800 flex items-center gap-2">
                  <Zap className="w-4 h-4" />
                  Key Design Decisions
                </p>
                <ul className="mt-2 space-y-1 text-sm text-amber-700">
                  <li>• BloodUnit ↔ Screening is 1:1 via UNIQUE(unit_id) — every unit gets exactly one screening</li>
                  <li>• BloodUnit ↔ Issuance is 1:1 via UNIQUE(unit_id) — a unit can never be issued twice</li>
                  <li>• All 11 tables are in BCNF with no transitive dependencies</li>
                  <li>• 30+ named CHECK constraints enforce domain rules at schema level</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="plsql" className="mt-4 space-y-4">
          {plsqlObjects.map(obj => (
            <Card key={obj.name}>
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    obj.type === 'Function' ? 'bg-blue-100' : obj.type === 'Procedure' ? 'bg-purple-100' : 'bg-amber-100'
                  }`}>
                    {obj.type === 'Function' ? <Zap className="w-4 h-4 text-blue-600" /> :
                     obj.type === 'Procedure' ? <FileCode2 className="w-4 h-4 text-purple-600" /> :
                     <Eye className="w-4 h-4 text-amber-600" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-semibold text-slate-900">{obj.name}</h3>
                      <Badge className={`text-[10px] ${
                        obj.type === 'Function' ? 'bg-blue-100 text-blue-700' :
                        obj.type === 'Procedure' ? 'bg-purple-100 text-purple-700' :
                        'bg-amber-100 text-amber-700'
                      }`}>
                        {obj.type}
                      </Badge>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">{obj.description}</p>
                    {obj.signature && (
                      <code className="block mt-2 text-[11px] font-mono bg-slate-100 px-2 py-1.5 rounded text-slate-700">
                        {obj.signature}
                      </code>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
