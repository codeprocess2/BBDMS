import { useState, createContext, useContext } from 'react';
import {
  LayoutDashboard, Users, Droplets, Building2, HeartPulse,
  ClipboardList, FlaskConical, Database, Menu, X,
  ChevronDown, LogOut, UserCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';

import Dashboard from '@/components/Dashboard';
import DonorsPage from '@/components/DonorsPage';
import BloodUnitsPage from '@/components/BloodUnitsPage';
import HospitalsPage from '@/components/HospitalsPage';
import RequestsPage from '@/components/RequestsPage';
import ScreeningPage from '@/components/ScreeningPage';
import AuditLogPage from '@/components/AuditLogPage';
import SchemaPage from '@/components/SchemaPage';
import LandingPage from '@/components/LandingPage';

import { staff } from '@/data/seedData';
import type { Staff } from '@/types/bbdms';

type Page = 'dashboard' | 'donors' | 'blood-units' | 'hospitals' | 'requests' | 'screening' | 'audit' | 'schema';
type Role = 'ADMIN' | 'RECEPTION' | 'LAB' | 'ISSUE' | 'AUDITOR';

const roleColors: Record<Role, string> = {
  ADMIN: 'bg-purple-100 text-purple-700',
  RECEPTION: 'bg-blue-100 text-blue-700',
  LAB: 'bg-emerald-100 text-emerald-700',
  ISSUE: 'bg-amber-100 text-amber-700',
  AUDITOR: 'bg-rose-100 text-rose-700',
};

const roleLabels: Record<Role, string> = {
  ADMIN: 'Administrator',
  RECEPTION: 'Reception',
  LAB: 'Lab Technician',
  ISSUE: 'Issue Counter',
  AUDITOR: 'Auditor',
};

interface AppContextType {
  currentUser: Staff;
  setCurrentUser: (user: Staff) => void;
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppContext');
  return ctx;
}

const navItems: { page: Page; label: string; icon: React.ElementType; roles: Role[] }[] = [
  { page: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['ADMIN', 'RECEPTION', 'LAB', 'ISSUE', 'AUDITOR'] },
  { page: 'donors', label: 'Donors', icon: Users, roles: ['ADMIN', 'RECEPTION', 'LAB', 'ISSUE'] },
  { page: 'blood-units', label: 'Blood Units', icon: Droplets, roles: ['ADMIN', 'LAB', 'ISSUE'] },
  { page: 'hospitals', label: 'Hospitals', icon: Building2, roles: ['ADMIN', 'RECEPTION', 'ISSUE'] },
  { page: 'requests', label: 'Requests & Issuance', icon: HeartPulse, roles: ['ADMIN', 'ISSUE'] },
  { page: 'screening', label: 'Screening', icon: FlaskConical, roles: ['ADMIN', 'LAB'] },
  { page: 'audit', label: 'Audit Log', icon: ClipboardList, roles: ['ADMIN', 'AUDITOR'] },
  { page: 'schema', label: 'Database Schema', icon: Database, roles: ['ADMIN', 'AUDITOR'] },
];

function Sidebar({ mobileOpen, onClose }: { mobileOpen: boolean; onClose: () => void }) {
  const { currentUser, currentPage, setCurrentPage } = useApp();
  const filteredNav = navItems.filter(n => n.roles.includes(currentUser.role));

  const sidebarContent = (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-200">
        <div className="w-9 h-9 rounded-lg bg-red-600 flex items-center justify-center">
          <Droplets className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-sm font-bold text-slate-800 leading-tight">BBDMS</h1>
          <p className="text-[10px] text-slate-500 leading-tight">Blood Bank Management</p>
        </div>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {filteredNav.map(item => {
          const active = currentPage === item.page;
          return (
            <button
              key={item.page}
              onClick={() => { setCurrentPage(item.page); onClose(); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                active
                  ? 'bg-red-50 text-red-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <item.icon className={`w-4 h-4 ${active ? 'text-red-600' : 'text-slate-400'}`} />
              {item.label}
            </button>
          );
        })}
      </nav>
      <div className="px-4 py-4 border-t border-slate-200">
        <div className="flex items-center gap-3">
          <Avatar className="w-8 h-8">
            <AvatarFallback className="text-xs bg-slate-200 text-slate-700">
              {currentUser.full_name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-slate-900 truncate">{currentUser.full_name}</p>
            <Badge variant="outline" className={`text-[10px] px-1.5 py-0 ${roleColors[currentUser.role]}`}>
              {roleLabels[currentUser.role]}
            </Badge>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-slate-200 fixed inset-y-0 left-0 z-30">
        {sidebarContent}
      </aside>
      {mobileOpen && (
        <>
          <div className="fixed inset-0 bg-black/40 z-40 lg:hidden" onClick={onClose} />
          <aside className="fixed inset-y-0 left-0 w-64 bg-white border-r border-slate-200 z-50 lg:hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200">
              <span className="font-semibold text-slate-800">Menu</span>
              <Button variant="ghost" size="icon" onClick={onClose}>
                <X className="w-5 h-5" />
              </Button>
            </div>
            {sidebarContent}
          </aside>
        </>
      )}
    </>
  );
}

export default function App() {
  const [currentUser, setCurrentUser] = useState<Staff>(staff[0]);
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [mobileOpen, setMobileOpen] = useState(false);

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return <Dashboard />;
      case 'donors': return <DonorsPage />;
      case 'blood-units': return <BloodUnitsPage />;
      case 'hospitals': return <HospitalsPage />;
      case 'requests': return <RequestsPage />;
      case 'screening': return <ScreeningPage />;
      case 'audit': return <AuditLogPage />;
      case 'schema': return <SchemaPage />;
      default: return <Dashboard />;
    }
  };

  const [showLanding, setShowLanding] = useState(true);

  if (showLanding) {
    return <LandingPage onEnter={() => setShowLanding(false)} />;
  }

  return (
    <AppContext.Provider value={{ currentUser, setCurrentUser, currentPage, setCurrentPage }}>
      <div className="min-h-screen bg-slate-50">
        <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
        <div className="lg:ml-64">
          <header className="sticky top-0 z-20 bg-white border-b border-slate-200 px-4 lg:px-8 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMobileOpen(true)}>
                <Menu className="w-5 h-5" />
              </Button>
              <h2 className="text-lg font-semibold text-slate-800">
                {navItems.find(n => n.page === currentPage)?.label || 'Dashboard'}
              </h2>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2">
                  <UserCircle className="w-5 h-5 text-slate-500" />
                  <span className="hidden sm:inline text-sm font-medium">{currentUser.full_name}</span>
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <div className="px-3 py-2 border-b border-slate-100">
                  <p className="text-xs text-slate-500">Switch Role</p>
                </div>
                {staff.map(s => (
                  <DropdownMenuItem key={s.staff_id} onClick={() => setCurrentUser(s)} className="flex items-center justify-between">
                    <span className="text-sm">{s.full_name}</span>
                    <Badge className={`text-[10px] ${roleColors[s.role]}`}>{roleLabels[s.role]}</Badge>
                  </DropdownMenuItem>
                ))}
                <div className="border-t border-slate-100 mt-1 pt-1">
                  <DropdownMenuItem className="text-red-600">
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </DropdownMenuItem>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
          </header>
          <main className="p-4 lg:p-8">
            {renderPage()}
          </main>
        </div>
      </div>
    </AppContext.Provider>
  );
}
