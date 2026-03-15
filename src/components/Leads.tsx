import React from 'react';
import { Search, Filter, Plus, MoreHorizontal, Mail, Phone, Globe } from 'lucide-react';

const leads = [
  { id: 1, name: 'Alex Johnson', company: 'TechFlow', email: 'alex@techflow.com', status: 'New', value: '$12,000' },
  { id: 2, name: 'Sarah Miller', company: 'GreenScale', email: 'sarah@greenscale.io', status: 'Contacted', value: '$8,500' },
  { id: 3, name: 'Michael Chen', company: 'CloudNine', email: 'm.chen@cloudnine.com', status: 'Qualified', value: '$25,000' },
  { id: 4, name: 'Emma Wilson', company: 'BrightPath', email: 'emma@brightpath.org', status: 'Proposal', value: '$15,000' },
  { id: 5, name: 'David Ross', company: 'PeakPerformance', email: 'david@peak.com', status: 'Negotiation', value: '$45,000' },
];

const StatusBadge = ({ status }: { status: string }) => {
  const styles: any = {
    'New': "bg-blue-50 text-blue-600",
    'Contacted': "bg-amber-50 text-amber-600",
    'Qualified': "bg-indigo-50 text-indigo-600",
    'Proposal': "bg-purple-50 text-purple-600",
    'Negotiation': "bg-emerald-50 text-emerald-600"
  };
  return (
    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${styles[status]}`}>
      {status}
    </span>
  );
};

export const Leads = () => {
  return (
    <div className="p-8 h-full flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Leads Pipeline</h2>
          <p className="text-sm text-slate-500">Manage your potential customers and sales opportunities.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-bold hover:bg-indigo-700 transition-all">
          <Plus size={18} />
          Add Lead
        </button>
      </div>

      <div className="flex items-center gap-3 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search leads..." 
            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 ring-indigo-500/20 focus:border-indigo-500 transition-all"
          />
        </div>
        <button className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-50">
          <Filter size={14} />
          Filter
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex-1">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-wider">Lead Name</th>
              <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-wider">Company</th>
              <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-wider">Potential Value</th>
              <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {leads.map((lead) => (
              <tr key={lead.id} className="hover:bg-slate-50 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-600">
                      {lead.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{lead.name}</p>
                      <p className="text-[10px] text-slate-400 font-medium">{lead.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600 font-medium">{lead.company}</td>
                <td className="px-6 py-4">
                  <StatusBadge status={lead.status} />
                </td>
                <td className="px-6 py-4 text-sm font-bold text-slate-900">{lead.value}</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-md transition-all">
                      <Mail size={16} />
                    </button>
                    <button className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-md transition-all">
                      <Phone size={16} />
                    </button>
                    <button className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-md transition-all">
                      <MoreHorizontal size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
