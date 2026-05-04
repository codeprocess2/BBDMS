import { useState, useMemo } from 'react';
import { Search, Droplets, AlertTriangle, CheckCircle2, Clock, XCircle, Package } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

import { bloodUnits, donations, donors, components } from '@/data/seedData';

const statusConfig: Record<string, { color: string; bg: string; icon: React.ElementType }> = {
  AVAILABLE: { color: 'text-green-700', bg: 'bg-green-100', icon: CheckCircle2 },
  EXPIRED: { color: 'text-slate-700', bg: 'bg-slate-100', icon: XCircle },
  ISSUED: { color: 'text-blue-700', bg: 'bg-blue-100', icon: Package },
  QUARANTINE: { color: 'text-amber-700', bg: 'bg-amber-100', icon: Clock },
  RESERVED: { color: 'text-purple-700', bg: 'bg-purple-100', icon: Package },
  DISCARDED: { color: 'text-red-700', bg: 'bg-red-100', icon: XCircle },
};

export default function BloodUnitsPage() {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  const filtered = useMemo(() => {
    let units = bloodUnits;
    if (activeTab !== 'all') {
      units = units.filter(u => u.status.toLowerCase() === activeTab);
    }
    if (search) {
      units = units.filter(u => {
        const donation = donations.find(d => d.donation_id === u.donation_id);
        const donor = donation ? donors.find(d => d.donor_id === donation.donor_id) : null;
        return (
          u.unit_id.toString().includes(search) ||
          donor?.full_name?.toLowerCase().includes(search.toLowerCase()) ||
          donor?.blood_group?.includes(search)
        );
      });
    }
    return units.map(u => {
      const donation = donations.find(d => d.donation_id === u.donation_id);
      const donor = donation ? donors.find(d => d.donor_id === donation.donor_id) : null;
      const comp = components.find(c => c.component_id === u.component_id);
      const today = new Date('2026-05-03');
      const expiry = new Date(u.expiry_date);
      const daysLeft = Math.floor((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
      return { ...u, donor_name: donor?.full_name || '-', donor_group: donor?.blood_group || '-', component_name: comp?.name || '-', days_left: daysLeft };
    }).sort((a, b) => b.unit_id - a.unit_id);
  }, [search, activeTab]);

  const counts = useMemo(() => ({
    all: bloodUnits.length,
    available: bloodUnits.filter(u => u.status === 'AVAILABLE').length,
    expired: bloodUnits.filter(u => u.status === 'EXPIRED').length,
    issued: bloodUnits.filter(u => u.status === 'ISSUED').length,
    quarantine: bloodUnits.filter(u => u.status === 'QUARANTINE').length,
  }), []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input placeholder="Search units..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9" />
        </div>
        <div className="flex gap-2">
          <Card className="px-3 py-2">
            <div className="flex items-center gap-2">
              <Droplets className="w-4 h-4 text-green-600" />
              <span className="text-sm font-semibold">{counts.available} Available</span>
            </div>
          </Card>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="bg-white border">
          <TabsTrigger value="all">All ({counts.all})</TabsTrigger>
          <TabsTrigger value="available">Available ({counts.available})</TabsTrigger>
          <TabsTrigger value="expired">Expired ({counts.expired})</TabsTrigger>
          <TabsTrigger value="issued">Issued ({counts.issued})</TabsTrigger>
          <TabsTrigger value="quarantine">Quarantine ({counts.quarantine})</TabsTrigger>
        </TabsList>
        <TabsContent value={activeTab} className="mt-4">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="bg-slate-50">
                    <TableHead className="text-xs font-semibold text-slate-600">Unit ID</TableHead>
                    <TableHead className="text-xs font-semibold text-slate-600">Donor</TableHead>
                    <TableHead className="text-xs font-semibold text-slate-600">Group</TableHead>
                    <TableHead className="text-xs font-semibold text-slate-600">Component</TableHead>
                    <TableHead className="text-xs font-semibold text-slate-600">Collection</TableHead>
                    <TableHead className="text-xs font-semibold text-slate-600">Expiry</TableHead>
                    <TableHead className="text-xs font-semibold text-slate-600">Days Left</TableHead>
                    <TableHead className="text-xs font-semibold text-slate-600">Status</TableHead>
                    <TableHead className="text-xs font-semibold text-slate-600">Location</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map(u => {
                    const config = statusConfig[u.status] || statusConfig.AVAILABLE;
                    const Icon = config.icon;
                    return (
                      <TableRow key={u.unit_id} className="hover:bg-slate-50">
                        <TableCell className="text-sm font-medium">#{u.unit_id}</TableCell>
                        <TableCell className="text-sm text-slate-900">{u.donor_name}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="text-xs font-semibold border-red-200 text-red-700">
                            {u.donor_group}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm text-slate-600">{u.component_name}</TableCell>
                        <TableCell className="text-sm text-slate-600">{u.collection_date}</TableCell>
                        <TableCell className="text-sm text-slate-600">{u.expiry_date}</TableCell>
                        <TableCell className="text-sm">
                          {u.status === 'EXPIRED' ? (
                            <span className="text-slate-400">—</span>
                          ) : u.days_left <= 7 && u.days_left >= 0 ? (
                            <span className="flex items-center gap-1 text-amber-600 font-medium">
                              <AlertTriangle className="w-3 h-3" /> {u.days_left}d
                            </span>
                          ) : u.days_left < 0 ? (
                            <span className="text-red-600 font-medium">{u.days_left}d</span>
                          ) : (
                            <span className="text-green-600">{u.days_left}d</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <Badge className={`${config.bg} ${config.color} text-xs flex items-center gap-1 w-fit`}>
                            <Icon className="w-3 h-3" />
                            {u.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm text-slate-500">{u.storage_location}</TableCell>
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
