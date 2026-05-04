import { useMemo } from 'react';
import {
  Users, Droplets, Building2, HeartPulse, AlertTriangle,
  CheckCircle2, Activity
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';

import {
  donors, bloodUnits, hospitals, requests, donations, recipients,
  getCompatibleGroups
} from '@/data/seedData';

export default function Dashboard() {
  const stats = useMemo(() => {
    const available = bloodUnits.filter(u => u.status === 'AVAILABLE').length;
    const expired = bloodUnits.filter(u => u.status === 'EXPIRED').length;
    const issued = bloodUnits.filter(u => u.status === 'ISSUED').length;
    const quarantine = bloodUnits.filter(u => u.status === 'QUARANTINE').length;
    const openRequests = requests.filter(r => r.status === 'OPEN').length;
    const emergencyRequests = requests.filter(r => r.urgency === 'EMERGENCY').length;
    const eligibleDonors = donors.filter(d => {
      if (!d.last_donation_date) return true;
      const last = new Date(d.last_donation_date);
      const today = new Date('2026-05-03');
      return Math.floor((today.getTime() - last.getTime()) / (1000 * 60 * 60 * 24)) >= 90;
    }).length;

    return { available, expired, issued, quarantine, openRequests, emergencyRequests, eligibleDonors };
  }, []);

  const inventoryByGroup = useMemo(() => {
    const map = new Map<string, number>();
    bloodUnits.filter(u => u.status === 'AVAILABLE').forEach(u => {
      const donation = donations.find(d => d.donation_id === u.donation_id);
      const donor = donation ? donors.find(d => d.donor_id === donation.donor_id) : null;
      if (donor) {
        map.set(donor.blood_group, (map.get(donor.blood_group) || 0) + 1);
      }
    });
    return Array.from(map.entries()).map(([group, count]) => ({ group, count })).sort((a, b) => a.group.localeCompare(b.group));
  }, []);

  const statusData = useMemo(() => [
    { name: 'Available', value: stats.available, color: '#16a34a' },
    { name: 'Expired', value: stats.expired, color: '#6b7280' },
    { name: 'Issued', value: stats.issued, color: '#2563eb' },
    { name: 'Quarantine', value: stats.quarantine, color: '#eab308' },
  ], [stats]);

  const requestUrgency = useMemo(() => [
    { name: 'Emergency', count: requests.filter(r => r.urgency === 'EMERGENCY').length },
    { name: 'Urgent', count: requests.filter(r => r.urgency === 'URGENT').length },
    { name: 'Routine', count: requests.filter(r => r.urgency === 'ROUTINE').length },
  ], []);

  const expiringSoon = useMemo(() => {
    const today = new Date('2026-05-03');
    return bloodUnits.filter(u => {
      if (u.status !== 'AVAILABLE') return false;
      const expiry = new Date(u.expiry_date);
      const days = Math.floor((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
      return days >= 0 && days <= 7;
    }).map(u => {
      const donation = donations.find(d => d.donation_id === u.donation_id);
      const donor = donation ? donors.find(d => d.donor_id === donation.donor_id) : null;
      const expiry = new Date(u.expiry_date);
      const days = Math.floor((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
      return { ...u, donor_name: donor?.full_name || 'Unknown', donor_group: donor?.blood_group || '-', days };
    }).sort((a, b) => a.days - b.days);
  }, []);

  const compatibilitySummary = useMemo(() => {
    return requests.filter(r => r.status === 'OPEN').map(req => {
      const recipient = recipients.find(rec => rec.recipient_id === req.recipient_id);
      const compatible = getCompatibleGroups(recipient?.blood_group || '');
      const availableUnits = bloodUnits.filter(u => {
        if (u.status !== 'AVAILABLE') return false;
        const donation = donations.find(d => d.donation_id === u.donation_id);
        const donor = donation ? donors.find(d => d.donor_id === donation.donor_id) : null;
        return donor && compatible.includes(donor.blood_group) && u.component_id === req.component_id;
      });
      return {
        request_id: req.request_id,
        recipient: recipient?.full_name || '-',
        blood_group: recipient?.blood_group || '-',
        urgency: req.urgency,
        units_needed: req.units_needed,
        compatible_available: availableUnits.length,
      };
    }).sort((a, b) => {
      const order = { EMERGENCY: 3, URGENT: 2, ROUTINE: 1 };
      return order[b.urgency] - order[a.urgency];
    });
  }, []);

  return (
    <div className="space-y-6">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Available Units</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{stats.available}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <Droplets className="w-5 h-5 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Open Requests</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{stats.openRequests}</p>
                {stats.emergencyRequests > 0 && (
                  <Badge variant="destructive" className="mt-1 text-xs">{stats.emergencyRequests} Emergency</Badge>
                )}
              </div>
              <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                <HeartPulse className="w-5 h-5 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Eligible Donors</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{stats.eligibleDonors}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Partner Hospitals</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{hospitals.length}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                <Building2 className="w-5 h-5 text-amber-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Inventory by Blood Group</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={inventoryByGroup}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="group" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#dc2626" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Unit Status Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={statusData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={4} dataKey="value">
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Legend />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Alerts & Requests Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              Expiring Soon (7 Days)
            </CardTitle>
          </CardHeader>
          <CardContent>
            {expiringSoon.length === 0 ? (
              <div className="flex items-center gap-2 text-sm text-slate-500 py-4">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                No units expiring in the next 7 days
              </div>
            ) : (
              <div className="space-y-2">
                {expiringSoon.map(u => (
                  <div key={u.unit_id} className="flex items-center justify-between p-3 bg-amber-50 rounded-lg border border-amber-100">
                    <div className="flex items-center gap-3">
                      <Droplets className="w-4 h-4 text-amber-600" />
                      <div>
                        <p className="text-sm font-medium text-slate-900">Unit #{u.unit_id}</p>
                        <p className="text-xs text-slate-500">{u.donor_name} ({u.donor_group})</p>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-xs text-amber-700 border-amber-300">
                      {u.days} days left
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <Activity className="w-4 h-4 text-red-500" />
              Open Requests & Compatibility
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 max-h-[300px] overflow-y-auto">
              {compatibilitySummary.map(req => (
                <div key={req.request_id} className="flex items-center justify-between p-3 bg-white rounded-lg border border-slate-200">
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-slate-900">Req #{req.request_id}</p>
                      <Badge className={`text-[10px] ${req.urgency === 'EMERGENCY' ? 'bg-red-100 text-red-700' : req.urgency === 'URGENT' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'}`}>
                        {req.urgency}
                      </Badge>
                    </div>
                    <p className="text-xs text-slate-500">{req.recipient} ({req.blood_group}) needs {req.units_needed} unit(s)</p>
                  </div>
                  <div className="text-right">
                    <p className={`text-sm font-bold ${req.compatible_available >= req.units_needed ? 'text-green-600' : req.compatible_available > 0 ? 'text-amber-600' : 'text-red-600'}`}>
                      {req.compatible_available}
                    </p>
                    <p className="text-[10px] text-slate-500">compatible</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Request Urgency Chart */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold">Request Urgency Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={requestUrgency} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis type="number" allowDecimals={false} tick={{ fontSize: 12 }} />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 12 }} width={80} />
              <Tooltip />
              <Bar dataKey="count" fill="#dc2626" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
