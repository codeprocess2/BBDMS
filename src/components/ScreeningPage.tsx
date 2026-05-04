import { useState } from 'react';
import { FlaskConical, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

import { screenings, bloodUnits, donations, donors, staff } from '@/data/seedData';

export default function ScreeningPage() {
  const [filter, setFilter] = useState<'all' | 'negative' | 'positive'>('all');

  const screeningData = screenings.map(s => {
    const unit = bloodUnits.find(u => u.unit_id === s.unit_id);
    const donation = unit ? donations.find(d => d.donation_id === unit.donation_id) : null;
    const donor = donation ? donors.find(d => d.donor_id === donation.donor_id) : null;
    const tester = staff.find(st => st.staff_id === s.tested_by);
    const allNegative = s.hiv === 'NEGATIVE' && s.hbv === 'NEGATIVE' && s.hcv === 'NEGATIVE' && s.syphilis === 'NEGATIVE' && s.malaria === 'NEGATIVE';
    return { ...s, donor_name: donor?.full_name || '-', donor_group: donor?.blood_group || '-', tester_name: tester?.full_name || '-', all_negative: allNegative };
  }).filter(s => {
    if (filter === 'negative') return s.all_negative;
    if (filter === 'positive') return !s.all_negative;
    return true;
  });

  const testBadge = (result: string) => {
    if (result === 'NEGATIVE') return <Badge className="bg-green-100 text-green-700 text-xs">NEGATIVE</Badge>;
    if (result === 'POSITIVE') return <Badge className="bg-red-100 text-red-700 text-xs">POSITIVE</Badge>;
    return <Badge className="bg-amber-100 text-amber-700 text-xs">PENDING</Badge>;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        <button onClick={() => setFilter('all')} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${filter === 'all' ? 'bg-red-50 text-red-700' : 'bg-white text-slate-600 border border-slate-200'}`}>All Screenings</button>
        <button onClick={() => setFilter('negative')} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${filter === 'negative' ? 'bg-green-50 text-green-700' : 'bg-white text-slate-600 border border-slate-200'}`}><CheckCircle2 className="w-3.5 h-3.5" /> All Negative</button>
        <button onClick={() => setFilter('positive')} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${filter === 'positive' ? 'bg-red-50 text-red-700' : 'bg-white text-slate-600 border border-slate-200'}`}><XCircle className="w-3.5 h-3.5" /> Any Positive</button>
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <FlaskConical className="w-5 h-5 text-emerald-600" />
            Screening Results
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50">
                <TableHead className="text-xs font-semibold text-slate-600">Screening ID</TableHead>
                <TableHead className="text-xs font-semibold text-slate-600">Unit ID</TableHead>
                <TableHead className="text-xs font-semibold text-slate-600">Donor</TableHead>
                <TableHead className="text-xs font-semibold text-slate-600">Group</TableHead>
                <TableHead className="text-xs font-semibold text-slate-600">HIV</TableHead>
                <TableHead className="text-xs font-semibold text-slate-600">HBV</TableHead>
                <TableHead className="text-xs font-semibold text-slate-600">HCV</TableHead>
                <TableHead className="text-xs font-semibold text-slate-600">Syphilis</TableHead>
                <TableHead className="text-xs font-semibold text-slate-600">Malaria</TableHead>
                <TableHead className="text-xs font-semibold text-slate-600">Tested By</TableHead>
                <TableHead className="text-xs font-semibold text-slate-600">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {screeningData.map(s => (
                <TableRow key={s.screening_id} className="hover:bg-slate-50">
                  <TableCell className="text-sm font-medium">#{s.screening_id}</TableCell>
                  <TableCell className="text-sm text-slate-600">#{s.unit_id}</TableCell>
                  <TableCell className="text-sm text-slate-900">{s.donor_name}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-xs border-red-200 text-red-700">{s.donor_group}</Badge>
                  </TableCell>
                  <TableCell>{testBadge(s.hiv)}</TableCell>
                  <TableCell>{testBadge(s.hbv)}</TableCell>
                  <TableCell>{testBadge(s.hcv)}</TableCell>
                  <TableCell>{testBadge(s.syphilis)}</TableCell>
                  <TableCell>{testBadge(s.malaria)}</TableCell>
                  <TableCell className="text-sm text-slate-600">{s.tester_name}</TableCell>
                  <TableCell>
                    {s.all_negative ? (
                      <Badge className="bg-green-100 text-green-700 text-xs flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Cleared
                      </Badge>
                    ) : (
                      <Badge className="bg-red-100 text-red-700 text-xs flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> Flagged
                      </Badge>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
