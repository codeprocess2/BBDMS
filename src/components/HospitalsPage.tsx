import { useState, useMemo } from 'react';
import { Search, Building2, MapPin, Phone } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

import { hospitals, recipients, requests, bloodUnits, donations, donors, getCompatibleGroups } from '@/data/seedData';

export default function HospitalsPage() {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('hospitals');

  const filteredHospitals = useMemo(() => {
    return hospitals.filter(h =>
      h.name.toLowerCase().includes(search.toLowerCase()) ||
      h.city.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const recipientsWithHospitals = useMemo(() => {
    return recipients.map(r => {
      const hospital = hospitals.find(h => h.hospital_id === r.hospital_id);
      const reqCount = requests.filter(req => req.recipient_id === r.recipient_id).length;
      return { ...r, hospital_name: hospital?.name || '-', hospital_city: hospital?.city || '-', request_count: reqCount };
    }).filter(r =>
      r.full_name.toLowerCase().includes(search.toLowerCase()) ||
      r.hospital_name.toLowerCase().includes(search.toLowerCase()) ||
      r.blood_group.includes(search)
    );
  }, [search]);

  const hospitalStats = useMemo(() => {
    return hospitals.map(h => {
      const recs = recipients.filter(r => r.hospital_id === h.hospital_id);
      const reqCount = recs.reduce((sum, r) => sum + requests.filter(req => req.recipient_id === r.recipient_id).length, 0);
      const openReqCount = recs.reduce((sum, r) => sum + requests.filter(req => req.recipient_id === r.recipient_id && req.status === 'OPEN').length, 0);
      return { ...h, recipient_count: recs.length, total_requests: reqCount, open_requests: openReqCount };
    });
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9" />
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="bg-white border">
          <TabsTrigger value="hospitals">Hospitals</TabsTrigger>
          <TabsTrigger value="recipients">Recipients</TabsTrigger>
        </TabsList>

        <TabsContent value="hospitals" className="mt-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredHospitals.map(h => {
              const stats = hospitalStats.find(s => s.hospital_id === h.hospital_id)!;
              return (
                <Card key={h.hospital_id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between">
                      <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                        <Building2 className="w-5 h-5 text-blue-600" />
                      </div>
                      <Badge variant="outline" className="text-xs">{h.city}</Badge>
                    </div>
                    <h3 className="text-base font-semibold text-slate-900 mt-3">{h.name}</h3>
                    <div className="space-y-1 mt-2">
                      <p className="text-xs text-slate-500 flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {h.address}
                      </p>
                      <p className="text-xs text-slate-500 flex items-center gap-1">
                        <Phone className="w-3 h-3" /> {h.contact}
                      </p>
                    </div>
                    <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-slate-100">
                      <div className="text-center">
                        <p className="text-lg font-bold text-slate-900">{stats.recipient_count}</p>
                        <p className="text-[10px] text-slate-500">Recipients</p>
                      </div>
                      <div className="text-center">
                        <p className="text-lg font-bold text-slate-900">{stats.total_requests}</p>
                        <p className="text-[10px] text-slate-500">Requests</p>
                      </div>
                      <div className="text-center">
                        <p className="text-lg font-bold text-red-600">{stats.open_requests}</p>
                        <p className="text-[10px] text-slate-500">Open</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="recipients" className="mt-4">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="bg-slate-50">
                    <TableHead className="text-xs font-semibold text-slate-600">ID</TableHead>
                    <TableHead className="text-xs font-semibold text-slate-600">Name</TableHead>
                    <TableHead className="text-xs font-semibold text-slate-600">Blood Group</TableHead>
                    <TableHead className="text-xs font-semibold text-slate-600">Hospital</TableHead>
                    <TableHead className="text-xs font-semibold text-slate-600">Age</TableHead>
                    <TableHead className="text-xs font-semibold text-slate-600">Gender</TableHead>
                    <TableHead className="text-xs font-semibold text-slate-600">Requests</TableHead>
                    <TableHead className="text-xs font-semibold text-slate-600">Compatible Units</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recipientsWithHospitals.map(r => {
                    const age = Math.floor((new Date('2026-05-03').getTime() - new Date(r.dob).getTime()) / (1000 * 60 * 60 * 24 * 365.25));
                    const compatible = getCompatibleGroups(r.blood_group);
                    const availableUnits = bloodUnits.filter(u => {
                      if (u.status !== 'AVAILABLE') return false;
                      const donation = donations.find(d => d.donation_id === u.donation_id);
                      const donor = donation ? donors.find(d => d.donor_id === donation.donor_id) : null;
                      return donor && compatible.includes(donor.blood_group);
                    }).length;
                    return (
                      <TableRow key={r.recipient_id} className="hover:bg-slate-50">
                        <TableCell className="text-sm font-medium">{r.recipient_id}</TableCell>
                        <TableCell className="text-sm text-slate-900">{r.full_name}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="text-xs font-semibold border-red-200 text-red-700">
                            {r.blood_group}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm text-slate-600">{r.hospital_name}</TableCell>
                        <TableCell className="text-sm text-slate-600">{age}</TableCell>
                        <TableCell className="text-sm text-slate-600">{r.gender}</TableCell>
                        <TableCell className="text-sm text-slate-600">{r.request_count}</TableCell>
                        <TableCell>
                          <Badge className={`text-xs ${availableUnits > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                            {availableUnits} units
                          </Badge>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
