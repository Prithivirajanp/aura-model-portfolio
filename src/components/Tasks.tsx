import React from 'react';
import { CheckCircle2, Circle, Clock, AlertCircle } from 'lucide-react';

const tasks = [
  { id: 1, title: 'Follow up with Code Sphere', priority: 'High', status: 'Pending', due: 'Today' },
  { id: 2, title: 'Send proposal to Capital Flow', priority: 'Medium', status: 'In Progress', due: 'Tomorrow' },
  { id: 3, title: 'Review marketing campaign', priority: 'Low', status: 'Completed', due: 'Yesterday' },
  { id: 4, title: 'Prepare for meeting with BioVita', priority: 'High', status: 'Pending', due: 'Mar 15' },
  { id: 5, title: 'Update CRM records', priority: 'Medium', status: 'Pending', due: 'Mar 16' },
];

const PriorityBadge = ({ priority }: { priority: string }) => {
  const styles: any = {
    High: "bg-rose-50 text-rose-600 border-rose-100",
    Medium: "bg-amber-50 text-amber-600 border-amber-100",
    Low: "bg-emerald-50 text-emerald-600 border-emerald-100"
  };
  return (
    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${styles[priority]}`}>
      {priority}
    </span>
  );
};

export const Tasks = () => {
  return (
    <div className="p-8 h-full overflow-y-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Task Management</h2>
          <p className="text-sm text-slate-500">Keep track of your daily activities and follow-ups.</p>
        </div>
        <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-bold hover:bg-indigo-700 transition-all">
          New Task
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="divide-y divide-slate-100">
          {tasks.map((task) => (
            <div key={task.id} className="p-4 flex items-center gap-4 hover:bg-slate-50 transition-colors group cursor-pointer">
              <div className="text-slate-300 group-hover:text-indigo-500 transition-colors">
                {task.status === 'Completed' ? <CheckCircle2 size={20} className="text-emerald-500" /> : <Circle size={20} />}
              </div>
              <div className="flex-1">
                <h4 className={`text-sm font-semibold ${task.status === 'Completed' ? 'text-slate-400 line-through' : 'text-slate-900'}`}>
                  {task.title}
                </h4>
                <div className="flex items-center gap-3 mt-1">
                  <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    <Clock size={12} />
                    {task.due}
                  </div>
                  <PriorityBadge priority={task.priority} />
                </div>
              </div>
              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-md transition-all">
                  <AlertCircle size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
