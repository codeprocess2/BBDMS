import { useState } from 'react';
import { ClipboardList, Filter, ArrowRightLeft, Plus, Trash2, Edit3 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

import { auditLogs } from '@/data/seedData';

const opConfig: Record<string, { color: string; icon: React.ElementType }> = {
  INSERT: { color: 'bg-green-100 text-green-700', icon: Plus },
  UPDATE: { color: 'bg-blue-100 text-blue-700', icon: Edit3 },
  DELETE: { color: 'bg-red-100 text-red-700', icon: Trash2 },
  ERROR: { color: 'bg-rose-100 text-rose-700', icon: Trash2 },
};

export default function AuditLogPage() {
  const [search, setSearch] = useState('');
  const [tableFilter, setTableFilter] = useState<string>('all');

  const filtered = auditLogs.filter(a => {
    const matchesSearch = a.table_name.toLowerCase().includes(search.toLowerCase()) ||
      a.record_pk.includes(search) ||
      a.changed_by.toLowerCase().includes(search.toLowerCase());
    const matchesTable = tableFilter === 'all' || a.table_name === tableFilter;
    return matchesSearch && matchesTable;
  }).sort((a, b) => b.audit_id - a.audit_id);

  const tables = ['all', ...Array.from(new Set(auditLogs.map(a => a.table_name)))];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="relative w-full sm:w-72">
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input placeholder="Search audit logs..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9" />
        </div>
        <div className="flex gap-2">
          {tables.map(t => (
            <button
              key={t}
              onClick={() => setTableFilter(t)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                tableFilter === t ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-white text-slate-600 border border-slate-200'
              }`}
            >
              {t === 'all' ? 'All Tables' : t}
            </button>
          ))}
        </div>
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <ClipboardList className="w-5 h-5 text-slate-600" />
            Audit Log
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50">
                <TableHead className="text-xs font-semibold text-slate-600">Audit ID</TableHead>
                <TableHead className="text-xs font-semibold text-slate-600">Table</TableHead>
                <TableHead className="text-xs font-semibold text-slate-600">Operation</TableHead>
                <TableHead className="text-xs font-semibold text-slate-600">Record PK</TableHead>
                <TableHead className="text-xs font-semibold text-slate-600">Old Value</TableHead>
                <TableHead className="text-xs font-semibold text-slate-600">New Value</TableHead>
                <TableHead className="text-xs font-semibold text-slate-600">Changed By</TableHead>
                <TableHead className="text-xs font-semibold text-slate-600">Timestamp</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map(a => {
                const config = opConfig[a.op_type] || opConfig.UPDATE;
                const Icon = config.icon;
                return (
                  <TableRow key={a.audit_id} className="hover:bg-slate-50">
                    <TableCell className="text-sm font-medium">#{a.audit_id}</TableCell>
                    <TableCell className="text-sm text-slate-900 font-medium">{a.table_name}</TableCell>
                    <TableCell>
                      <Badge className={`${config.color} text-xs flex items-center gap-1 w-fit`}>
                        <Icon className="w-3 h-3" />
                        {a.op_type}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-slate-600">{a.record_pk}</TableCell>
                    <TableCell className="text-sm text-slate-500">{a.old_value || '—'}</TableCell>
                    <TableCell className="text-sm text-slate-900">
                      <div className="flex items-center gap-2">
                        {a.old_value && (
                          <>
                            <span className="text-slate-400 line-through">{a.old_value}</span>
                            <ArrowRightLeft className="w-3 h-3 text-slate-400" />
                          </>
                        )}
                        <span>{a.new_value}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-slate-600">{a.changed_by}</TableCell>
                    <TableCell className="text-sm text-slate-500">{a.changed_at}</TableCell>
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
