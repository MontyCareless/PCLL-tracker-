
import React from 'react';
import { Subject, DaySchedule, Status } from '../types';
import { SlidersHorizontal, Plus, Minus } from 'lucide-react';

interface WeightAdjusterProps {
  currentDay: DaySchedule;
  allDays: DaySchedule[];
  onAdjust: (subject: Subject, direction: 'increase' | 'decrease') => void;
}

const SUBJECT_CONFIG = [
  { id: Subject.CCP, label: 'CCP', color: 'bg-blue-500', bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
  { id: Subject.CivLit, label: 'Civ Lit', color: 'bg-purple-500', bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
  { id: Subject.Conveyancing, label: 'Convey', color: 'bg-emerald-500', bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
  { id: Subject.ProfConduct, label: 'Conduct', color: 'bg-rose-500', bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-200' },
];

const WeightAdjuster: React.FC<WeightAdjusterProps> = ({ currentDay, allDays, onAdjust }) => {
  
  // Calculate minutes per subject for TODAY (excluding completed tasks for accurate "remaining workload" feel)
  const getMinutesForDay = (subject: Subject) => {
    return currentDay.tasks
      .filter(t => t.subject === subject && t.status !== Status.Completed)
      .reduce((acc, t) => acc + t.estimatedMinutes, 0);
  };

  // Calculate total REMAINING minutes for this subject across ALL future days
  const getTotalFutureMinutes = (subject: Subject) => {
    let total = 0;
    const dayIdx = allDays.findIndex(d => d.dayId === currentDay.dayId);
    if (dayIdx === -1) return 0;

    for (let i = dayIdx + 1; i < allDays.length; i++) {
      total += allDays[i].tasks
        .filter(t => t.subject === subject && t.status !== Status.Completed)
        .reduce((acc, t) => acc + t.estimatedMinutes, 0);
    }
    return total;
  };

  const dayIdx = allDays.findIndex(d => d.dayId === currentDay.dayId);
  const isLastDay = dayIdx === allDays.length - 1;

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-stone-200 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-stone-700">
          <SlidersHorizontal size={18} />
          <h3 className="font-bold text-sm uppercase tracking-wide">Workload Adjuster</h3>
        </div>
        <span className="text-[10px] text-stone-400 bg-stone-100 px-2 py-1 rounded-full">
          Tap +/- to push/pull topics
        </span>
      </div>

      <div className="space-y-4">
        {SUBJECT_CONFIG.map((conf) => {
          const currentMinutes = getMinutesForDay(conf.id);
          const futureMinutes = getTotalFutureMinutes(conf.id);
          
          // If no tasks for this subject remain anywhere, don't show controls
          if (futureMinutes === 0 && currentMinutes === 0) return null;

          // Visual bar calculation
          // Max width represents 6 hours (360 mins) for scale visual
          const percentage = Math.min(100, (currentMinutes / 360) * 100); 

          return (
            <div key={conf.id} className="flex items-center gap-3">
              {/* Label */}
              <div className={`w-16 shrink-0 text-[10px] font-bold px-1 py-1.5 rounded text-center uppercase tracking-tight border ${conf.bg} ${conf.text} ${conf.border}`}>
                {conf.label}
              </div>
              
              {/* Controls & Bar */}
              <div className="flex-1 flex items-center gap-3">
                {/* Decrease (Push to tomorrow) */}
                <button 
                  onClick={() => onAdjust(conf.id, 'decrease')}
                  disabled={currentMinutes === 0 || isLastDay}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-stone-100 text-stone-500 hover:bg-stone-200 hover:text-stone-700 disabled:opacity-20 disabled:cursor-not-allowed transition-all active:scale-95 shadow-sm border border-stone-200"
                  title="Defer last topic to tomorrow"
                >
                  <Minus size={14} strokeWidth={3} />
                </button>

                {/* Visual Weight Bar */}
                <div className="flex-1 h-3 bg-stone-100 rounded-full overflow-hidden relative shadow-inner">
                   {/* Background stripes for texture */}
                   <div className="absolute inset-0 opacity-5 bg-[linear-gradient(45deg,transparent_25%,#000_25%,#000_50%,transparent_50%,transparent_75%,#000_75%,#000_100%)] bg-[length:8px_8px]"></div>
                   
                   {/* The Bar */}
                   <div 
                      className={`absolute top-0 left-0 h-full transition-all duration-500 ease-out ${conf.color} shadow-sm`} 
                      style={{ width: `${percentage}%` }} 
                   />
                </div>

                {/* Increase (Pull from future) */}
                <button 
                  onClick={() => onAdjust(conf.id, 'increase')}
                  disabled={futureMinutes === 0} 
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-stone-100 text-stone-500 hover:bg-stone-200 hover:text-stone-700 disabled:opacity-20 disabled:cursor-not-allowed transition-all active:scale-95 shadow-sm border border-stone-200"
                  title="Bring next topic to today"
                >
                  <Plus size={14} strokeWidth={3} />
                </button>
              </div>

              {/* Time Display */}
              <div className="w-14 shrink-0 text-right">
                <span className={`text-sm font-bold font-mono ${currentMinutes > 0 ? 'text-stone-700' : 'text-stone-300'}`}>
                  {(currentMinutes / 60).toFixed(1)}h
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WeightAdjuster;
