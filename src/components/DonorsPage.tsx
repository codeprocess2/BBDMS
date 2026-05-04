import { useState, useMemo } from 'react';
import { Search, Plus, CheckCircle2, XCircle, Calendar, Phone, UserPlus } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

import { donors, donations, donorEligible } from '@/data/seedData';
import type { Donor } from '@/types/bbdms';

export default function DonorsPage() {
  const [search, setSearch] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [donorList, setDonorList] = useState<Donor[]>(donors);
  const [newDonor, setNewDonor] = useState<Partial<Donor>>({
    gender: 'M',
    blood_group: 'O+',
  });
  const [error, setError] = useState('');

  const filtered = useMemo(() => {
    return donorList.filter(d =>
      d.full_name.toLowerCase().includes(search.toLowerCase()) ||
      d.blood_group.toLowerCase().includes(search.toLowerCase()) ||
      d.contact.includes(search)
    );
  }, [search, donorList]);

  const handleAddDonor = () => {
    setError('');
    if (!newDonor.full_name || !newDonor.dob || !newDonor.contact) {
      setError('Please fill all required fields');
      return;
    }
    const age = Math.floor((new Date('2026-05-03').getTime() - new Date(newDonor.dob!).getTime()) / (1000 * 60 * 60 * 24 * 365.25));
    if (age < 18 || age > 65) {
      setError('Donor age must be between 18 and 65 years');
      return;
    }
    const donor: Donor = {
      donor_id: Math.max(...donorList.map(d => d.donor_id)) + 1,
      full_name: newDonor.full_name!,
      dob: newDonor.dob!,
      gender: newDonor.gender as 'M' | 'F' | 'O',
      blood_group: newDonor.blood_group!,
      contact: newDonor.contact!,
      email: newDonor.email || '',
      address: newDonor.address || '',
      last_donation_date: null,
      registered_on: '2026-05-03',
      is_active: 'Y',
    };
    setDonorList([...donorList, donor]);
    setShowAdd(false);
    setNewDonor({ gender: 'M', blood_group: 'O+' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input placeholder="Search donors..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9" />
        </div>
        <Dialog open={showAdd} onOpenChange={setShowAdd}>
          <DialogTrigger asChild>
            <Button className="bg-red-600 hover:bg-red-700">
              <UserPlus className="w-4 h-4 mr-2" />
              Register Donor
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Register New Donor</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-2">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label>Full Name *</Label>
                  <Input value={newDonor.full_name || ''} onChange={e => setNewDonor({ ...newDonor, full_name: e.target.value })} />
                </div>
                <div className="space-y-1.5">
                  <Label>Date of Birth *</Label>
                  <Input type="date" value={newDonor.dob || ''} onChange={e => setNewDonor({ ...newDonor, dob: e.target.value })} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label>Gender</Label>
                  <Select value={newDonor.gender} onValueChange={(v: 'M' | 'F' | 'O') => setNewDonor({ ...newDonor, gender: v })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="M">Male</SelectItem>
                      <SelectItem value="F">Female</SelectItem>
                      <SelectItem value="O">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label>Blood Group</Label>
                  <Select value={newDonor.blood_group} onValueChange={v => setNewDonor({ ...newDonor, blood_group: v })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {['O+','O-','A+','A-','B+','B-','AB+','AB-'].map(bg => (
                        <SelectItem key={bg} value={bg}>{bg}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-1.5">
                <Label>Contact *</Label>
                <Input value={newDonor.contact || ''} onChange={e => setNewDonor({ ...newDonor, contact: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label>Email</Label>
                <Input value={newDonor.email || ''} onChange={e => setNewDonor({ ...newDonor, email: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label>Address</Label>
                <Input value={newDonor.address || ''} onChange={e => setNewDonor({ ...newDonor, address: e.target.value })} />
              </div>
              {error && <p className="text-sm text-red-600">{error}</p>}
              <Button className="w-full bg-red-600 hover:bg-red-700" onClick={handleAddDonor}>
                <Plus className="w-4 h-4 mr-2" />
                Register Donor
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50">
                <TableHead className="text-xs font-semibold text-slate-600">ID</TableHead>
                <TableHead className="text-xs font-semibold text-slate-600">Name</TableHead>
                <TableHead className="text-xs font-semibold text-slate-600">Blood Group</TableHead>
                <TableHead className="text-xs font-semibold text-slate-600">Age</TableHead>
                <TableHead className="text-xs font-semibold text-slate-600">Gender</TableHead>
                <TableHead className="text-xs font-semibold text-slate-600">Last Donation</TableHead>
                <TableHead className="text-xs font-semibold text-slate-600">Eligibility</TableHead>
                <TableHead className="text-xs font-semibold text-slate-600">Donations</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map(donor => {
                const age = Math.floor((new Date('2026-05-03').getTime() - new Date(donor.dob).getTime()) / (1000 * 60 * 60 * 24 * 365.25));
                const eligible = donorEligible(donor);
                const donationCount = donations.filter(d => d.donor_id === donor.donor_id).length;
                return (
                  <TableRow key={donor.donor_id} className="hover:bg-slate-50">
                    <TableCell className="text-sm font-medium">{donor.donor_id}</TableCell>
                    <TableCell>
                      <div>
                        <p className="text-sm font-medium text-slate-900">{donor.full_name}</p>
                        <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                          <Phone className="w-3 h-3" /> {donor.contact}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-xs font-semibold border-red-200 text-red-700">
                        {donor.blood_group}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-slate-600">{age}</TableCell>
                    <TableCell className="text-sm text-slate-600">{donor.gender}</TableCell>
                    <TableCell className="text-sm text-slate-600">
                      {donor.last_donation_date ? (
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {donor.last_donation_date}
                        </span>
                      ) : (
                        <span className="text-slate-400">Never</span>
                      )}
                    </TableCell>
                    <TableCell>
                      {eligible ? (
                        <Badge className="bg-green-100 text-green-700 text-xs flex items-center gap-1 w-fit">
                          <CheckCircle2 className="w-3 h-3" /> Eligible
                        </Badge>
                      ) : (
                        <Badge className="bg-red-100 text-red-700 text-xs flex items-center gap-1 w-fit">
                          <XCircle className="w-3 h-3" /> Deferred
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-sm text-slate-600">{donationCount}</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
