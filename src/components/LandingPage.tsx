import { useState } from 'react';
import { Droplets, HeartPulse, ShieldCheck, Database, ArrowRight, Users, FlaskConical, ClipboardCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function LandingPage({ onEnter }: { onEnter: () => void }) {
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);

  const features = [
    { icon: Users, title: 'Donor Management', desc: 'Register donors, track donation history, and enforce 90-day deferral rules automatically.' },
    { icon: Droplets, title: 'Blood Inventory', desc: 'Real-time tracking of blood units with expiry alerts and status workflows.' },
    { icon: HeartPulse, title: 'Request & Issuance', desc: 'ABO/Rh compatibility checking with atomic issuance and concurrency-safe row locking.' },
    { icon: FlaskConical, title: 'Lab Screening', desc: 'HIV, HBV, HCV, Syphilis, and Malaria screening with automatic unit release.' },
    { icon: ShieldCheck, title: 'Audit Logging', desc: 'Complete trigger-based audit trail for every change to donor, unit, and issuance data.' },
    { icon: Database, title: 'PL/SQL Backend', desc: 'Oracle 23ai with functions, procedures, triggers, and ACID transactional safety.' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src="/hero-bg.jpg" alt="" className="w-full h-full object-cover opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-white/30 to-white" />
        </div>
        
        <div className="relative max-w-6xl mx-auto px-6 py-20 lg:py-28 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-50 border border-red-200 mb-6">
            <Droplets className="w-4 h-4 text-red-600" />
            <span className="text-sm font-medium text-red-700">UCS310 DBMS Project</span>
          </div>
          
          <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 tracking-tight">
            Blood Bank &<br />
            <span className="text-red-600">Donor Management System</span>
          </h1>
          
          <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            A teaching-grade reference implementation demonstrating how clinical safety rules 
            can be encoded directly in the database layer — from donor eligibility to 
            atomic blood unit issuance with ABO/Rh compatibility verification.
          </p>
          
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white px-8 h-12 text-base" onClick={onEnter}>
              Enter Dashboard <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button variant="outline" size="lg" className="h-12 text-base px-8 border-slate-300" onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}>
              Explore Features
            </Button>
          </div>

          <div className="mt-12 flex items-center justify-center gap-6 text-sm text-slate-500">
            <span className="flex items-center gap-1.5"><Database className="w-4 h-4" /> Oracle 23ai</span>
            <span className="w-1 h-1 rounded-full bg-slate-300" />
            <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4" /> ACID Safe</span>
            <span className="w-1 h-1 rounded-full bg-slate-300" />
            <span className="flex items-center gap-1.5"><ClipboardCheck className="w-4 h-4" /> BCNF Normalized</span>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="border-y border-slate-200 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <p className="text-3xl font-bold text-slate-900">11</p>
            <p className="text-sm text-slate-500 mt-1">Normalized Tables</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-slate-900">3</p>
            <p className="text-sm text-slate-500 mt-1">PL/SQL Functions</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-slate-900">2</p>
            <p className="text-sm text-slate-500 mt-1">Atomic Procedures</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-slate-900">5</p>
            <p className="text-sm text-slate-500 mt-1">Database Triggers</p>
          </div>
        </div>
      </div>

      {/* Features */}
      <div id="features" className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-slate-900">System Architecture</h2>
          <p className="mt-3 text-slate-600 max-w-xl mx-auto">
            Every safety-critical rule is enforced at the database layer — not by staff memory.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => {
            const Icon = f.icon;
            const isHovered = hoveredFeature === i;
            return (
              <div
                key={i}
                className={`p-6 rounded-xl border transition-all duration-300 cursor-default ${
                  isHovered ? 'border-red-200 bg-red-50 shadow-md' : 'border-slate-200 bg-white'
                }`}
                onMouseEnter={() => setHoveredFeature(i)}
                onMouseLeave={() => setHoveredFeature(null)}
              >
                <div className={`w-11 h-11 rounded-lg flex items-center justify-center mb-4 transition-colors ${
                  isHovered ? 'bg-red-600' : 'bg-red-100'
                }`}>
                  <Icon className={`w-5 h-5 transition-colors ${isHovered ? 'text-white' : 'text-red-600'}`} />
                </div>
                <h3 className="text-base font-semibold text-slate-900">{f.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Workflow Section */}
      <div className="bg-slate-900 text-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold">End-to-End Transaction Flow</h2>
            <p className="mt-3 text-slate-400 max-w-xl mx-auto">
              From donor registration to blood issuance — every step is guarded by schema constraints and triggers.
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {[
              { step: '1', title: 'Donor Registration', desc: 'Age 18-65 validation, blood group check' },
              { step: '2', title: 'Donation Event', desc: '90-day deferral enforced by trigger' },
              { step: '3', title: 'Lab Screening', desc: '5-test panel, auto-release on negative' },
              { step: '4', title: 'Unit Issuance', desc: 'FOR UPDATE NOWAIT, ABO/Rh check, atomic COMMIT' },
            ].map((s, i, arr) => (
              <div key={i} className="flex items-center gap-4">
                <div className="flex flex-col items-center text-center w-48">
                  <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center text-sm font-bold">
                    {s.step}
                  </div>
                  <h4 className="mt-3 text-sm font-semibold">{s.title}</h4>
                  <p className="mt-1 text-xs text-slate-400">{s.desc}</p>
                </div>
                {i < arr.length - 1 && (
                  <ArrowRight className="hidden md:block w-5 h-5 text-slate-600 flex-shrink-0" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold text-slate-900">Ready to explore the system?</h2>
        <p className="mt-3 text-slate-600 max-w-xl mx-auto">
          Switch between 5 user roles — Administrator, Reception, Lab Technician, Issue Counter, and Auditor.
        </p>
        <Button size="lg" className="mt-8 bg-red-600 hover:bg-red-700 text-white px-8 h-12 text-base" onClick={onEnter}>
          Launch Dashboard <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
      </div>

      {/* Footer */}
      <div className="border-t border-slate-200 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <Droplets className="w-4 h-4 text-red-600" />
            <span className="font-medium text-slate-700">BBDMS</span>
            <span>— Blood Bank & Donor Management System</span>
          </div>
          <div>
            Devansh Gupta, Matreyi Suryan, Ayati Gupta — Thapar Institute of Engineering and Technology
          </div>
        </div>
      </div>
    </div>
  );
}
