import { useState, useMemo } from 'react';
import { HeartPulse, CheckCircle2, ShieldCheck, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

import { requests, recipients, hospitals, bloodUnits, donations, donors, components, getCompatibleGroups, issuances as seedIssuances, staff, auditLogs as seedAuditLogs } from '@/data/seedData';
import type { Issuance, AuditLog } from '@/types/bbdms';

export default function RequestsPage() {
  const [selectedRequest, setSelectedRequest] = useState<number | null>(null);
  const [selectedUnit, setSelectedUnit] = useState<number | null>(null);
  const [issueDialogOpen, setIssueDialogOpen] = useState(false);
  const [issuances, setIssuances] = useState<Issuance[]>(seedIssuances);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(seedAuditLogs);
  const [successMsg, setSuccessMsg] = useState('');

  const requestsWithDetails = useMemo(() => {
    return requests.map(req => {
      const recipient = recipients.find(r => r.recipient_id === req.recipient_id);
      const hospital = recipient ? hospitals.find(h => h.hospital_id === recipient.hospital_id) : null;
      const component = components.find(c => c.component_id === req.component_id);
      const compatible = getCompatibleGroups(recipient?.blood_group || '');
      const availableUnits = bloodUnits.filter(u => {
        if (u.status !== 'AVAILABLE') return false;
        const donation = donations.find(d => d.donation_id === u.donation_id);
        const donor = donation ? donors.find(d => d.donor_id === donation.donor_id) : null;
        return donor && compatible.includes(donor.blood_group) && u.component_id === req.component_id;
      });
      const issuedCount = issuances.filter(i => i.request_id === req.request_id).length;
      return {
        ...req,
        recipient_name: recipient?.full_name || '-',
        recipient_blood_group: recipient?.blood_group || '-',
        hospital_name: hospital?.name || '-',
        component_name: component?.name || '-',
        compatible_available: availableUnits.length,
        issued_count: issuedCount,
        available_units_list: availableUnits,
      };
    }).sort((a, b) => {
      const order = { EMERGENCY: 3, URGENT: 2, ROUTINE: 1 };
      return order[b.urgency] - order[a.urgency];
    });
  }, [issuances]);

  const openIssueDialog = (requestId: number) => {
    setSelectedRequest(requestId);
    setSelectedUnit(null);
    setIssueDialogOpen(true);
    setSuccessMsg('');
  };

  const handleIssue = () => {
    if (!selectedRequest || !selectedUnit) return;
    const req = requests.find(r => r.request_id === selectedRequest);
    if (!req) return;

    const newIssuance: Issuance = {
      issuance_id: Math.max(0, ...issuances.map(i => i.issuance_id)) + 1,
      request_id: selectedRequest,
      unit_id: selectedUnit,
      issued_on: '2026-05-03 14:00:00',
      issued_by: 4,
      notes: 'Issued via web interface',
    };

    const newAudit: AuditLog = {
      audit_id: Math.max(0, ...auditLogs.map(a => a.audit_id)) + 1,
      table_name: 'blood_unit',
      op_type: 'UPDATE',
      record_pk: selectedUnit.toString(),
      old_value: 'AVAILABLE',
      new_value: 'ISSUED',
      changed_by: 'BBDMS_WEB',
      changed_at: '2026-05-03 14:00:00',
    };

    setIssuances([...issuances, newIssuance]);
    setAuditLogs([...auditLogs, newAudit]);
    setSuccessMsg(`Unit #${selectedUnit} issued successfully to Request #${selectedRequest}`);
    setTimeout(() => {
      setIssueDialogOpen(false);
      setSuccessMsg('');
    }, 2000);
  };

  const selectedReq = requestsWithDetails.find(r => r.request_id === selectedRequest);

  return (
    <div className="space-y-6">
      {successMsg && (
        <div className="flex items-center gap-2 p-3 bg-green-50 text-green-700 rounded-lg border border-green-200">
          <CheckCircle2 className="w-5 h-5" />
          {successMsg}
        </div>
      )}

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <HeartPulse className="w-5 h-5 text-red-600" />
            Blood Requests & Issuance
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50">
                <TableHead className="text-xs font-semibold text-slate-600">Request ID</TableHead>
                <TableHead className="text-xs font-semibold text-slate-600">Recipient</TableHead>
                <TableHead className="text-xs font-semibold text-slate-600">Blood Group</TableHead>
                <TableHead className="text-xs font-semibold text-slate-600">Hospital</TableHead>
                <TableHead className="text-xs font-semibold text-slate-600">Component</TableHead>
                <TableHead className="text-xs font-semibold text-slate-600">Needed</TableHead>
                <TableHead className="text-xs font-semibold text-slate-600">Urgency</TableHead>
                <TableHead className="text-xs font-semibold text-slate-600">Compatible</TableHead>
                <TableHead className="text-xs font-semibold text-slate-600">Issued</TableHead>
                <TableHead className="text-xs font-semibold text-slate-600">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {requestsWithDetails.map(req => (
                <TableRow key={req.request_id} className="hover:bg-slate-50">
                  <TableCell className="text-sm font-medium">#{req.request_id}</TableCell>
                  <TableCell className="text-sm text-slate-900">{req.recipient_name}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-xs font-semibold border-red-200 text-red-700">
                      {req.recipient_blood_group}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-slate-600">{req.hospital_name}</TableCell>
                  <TableCell className="text-sm text-slate-600">{req.component_name}</TableCell>
                  <TableCell className="text-sm text-slate-600">{req.units_needed}</TableCell>
                  <TableCell>
                    <Badge className={`text-xs ${req.urgency === 'EMERGENCY' ? 'bg-red-100 text-red-700' : req.urgency === 'URGENT' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'}`}>
                      {req.urgency}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={`text-xs ${req.compatible_available >= req.units_needed ? 'bg-green-100 text-green-700' : req.compatible_available > 0 ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>
                      {req.compatible_available} units
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-slate-600">{req.issued_count} / {req.units_needed}</TableCell>
                  <TableCell>
                    {req.status === 'OPEN' && req.compatible_available > 0 ? (
                      <Button size="sm" className="bg-red-600 hover:bg-red-700 h-7 text-xs" onClick={() => openIssueDialog(req.request_id)}>
                        Issue <ArrowRight className="w-3 h-3 ml-1" />
                      </Button>
                    ) : req.status === 'OPEN' ? (
                      <Badge variant="outline" className="text-xs text-slate-400">No Stock</Badge>
                    ) : (
                      <Badge className="bg-green-100 text-green-700 text-xs">Fulfilled</Badge>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Issuance History */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold">Issuance History</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50">
                <TableHead className="text-xs font-semibold text-slate-600">Issuance ID</TableHead>
                <TableHead className="text-xs font-semibold text-slate-600">Request ID</TableHead>
                <TableHead className="text-xs font-semibold text-slate-600">Unit ID</TableHead>
                <TableHead className="text-xs font-semibold text-slate-600">Donor Group</TableHead>
                <TableHead className="text-xs font-semibold text-slate-600">Issued On</TableHead>
                <TableHead className="text-xs font-semibold text-slate-600">Issued By</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {issuances.map(i => {
                const unit = bloodUnits.find(u => u.unit_id === i.unit_id);
                const donation = unit ? donations.find(d => d.donation_id === unit.donation_id) : null;
                const donor = donation ? donors.find(d => d.donor_id === donation.donor_id) : null;
                const issuer = staff.find(s => s.staff_id === i.issued_by);
                return (
                  <TableRow key={i.issuance_id} className="hover:bg-slate-50">
                    <TableCell className="text-sm font-medium">#{i.issuance_id}</TableCell>
                    <TableCell className="text-sm text-slate-600">#{i.request_id}</TableCell>
                    <TableCell className="text-sm text-slate-600">#{i.unit_id}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-xs border-red-200 text-red-700">
                        {donor?.blood_group || '-'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-slate-600">{i.issued_on}</TableCell>
                    <TableCell className="text-sm text-slate-600">{issuer?.full_name || '-'}</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Issue Dialog */}
      <Dialog open={issueDialogOpen} onOpenChange={setIssueDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Issue Blood Unit</DialogTitle>
          </DialogHeader>
          {selectedReq && (
            <div className="space-y-4 pt-2">
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <p className="text-sm font-medium text-slate-900">Request #{selectedReq.request_id}</p>
                <p className="text-xs text-slate-500">{selectedReq.recipient_name} ({selectedReq.recipient_blood_group}) needs {selectedReq.component_name}</p>
              </div>

              <div>
                <p className="text-sm font-medium text-slate-900 mb-2">Select Compatible Unit:</p>
                <div className="space-y-2 max-h-[250px] overflow-y-auto">
                  {selectedReq.available_units_list.length === 0 ? (
                    <p className="text-sm text-slate-500">No compatible units available.</p>
                  ) : (
                    selectedReq.available_units_list.map(u => {
                      const donation = donations.find(d => d.donation_id === u.donation_id);
                      const donor = donation ? donors.find(d => d.donor_id === donation.donor_id) : null;
                      const today = new Date('2026-05-03');
                      const expiry = new Date(u.expiry_date);
                      const daysLeft = Math.floor((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
                      const isSelected = selectedUnit === u.unit_id;
                      return (
                        <button
                          key={u.unit_id}
                          onClick={() => setSelectedUnit(u.unit_id)}
                          className={`w-full flex items-center justify-between p-3 rounded-lg border text-left transition-colors ${
                            isSelected ? 'border-red-500 bg-red-50' : 'border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${isSelected ? 'border-red-500' : 'border-slate-300'}`}>
                              {isSelected && <div className="w-2 h-2 rounded-full bg-red-500" />}
                            </div>
                            <div>
                              <p className="text-sm font-medium text-slate-900">Unit #{u.unit_id}</p>
                              <p className="text-xs text-slate-500">{donor?.full_name} ({donor?.blood_group})</p>
                            </div>
                          </div>
                          <Badge variant="outline" className={`text-xs ${daysLeft <= 7 ? 'text-amber-700 border-amber-300' : 'text-green-700 border-green-300'}`}>
                            {daysLeft}d left
                          </Badge>
                        </button>
                      );
                    })
                  )}
                </div>
              </div>

              <Button
                className="w-full bg-red-600 hover:bg-red-700"
                disabled={!selectedUnit || selectedReq.available_units_list.length === 0}
                onClick={handleIssue}
              >
                <ShieldCheck className="w-4 h-4 mr-2" />
                Confirm Issuance
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
