import React from 'react';
import { Task, Status, Subject } from '../types';
import { Clock, CheckCircle2, ArrowRightCircle, AlertCircle } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  onTimeUpdate: (id: string, minutes: number) => void;
  onStatusChange: (id: string, status: Status) => void;
  onDefer: (id: string) => void;
}

const getSubjectColor = (subject: Subject) => {
  switch (subject) {
    case Subject.CCP: return 'bg-blue-100 text-blue-800 border-blue-200';
    case Subject.CivLit: return 'bg-purple-100 text-purple-800 border-purple-200';
    case Subject.Conveyancing: return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    case Subject.ProfConduct: return 'bg-rose-100 text-rose-800 border-rose-200';
    default: return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};

const TaskCard: React.FC<TaskCardProps> = ({ task, onTimeUpdate, onStatusChange, onDefer }) => {
  const isCompleted = task.status === Status.Completed;
  const isOverTime = task.actualMinutes > task.estimatedMinutes;

  return (
    <div className={`p-4 mb-4 rounded-xl border transition-all duration-300 ${isCompleted ? 'bg-stone-50 border-stone-200 opacity-75' : 'bg-white border-stone-200 shadow-sm hover:shadow-md'}`}>
      <div className="flex justify-between items-start mb-2">
        <div>
          <span className={`text-xs font-bold px-2 py-1 rounded-full border ${getSubjectColor(task.subject)}`}>
            {task.subject}
          </span>
          <h3 className={`text-lg font-bold mt-2 text-stone-800 ${isCompleted ? 'line-through text-stone-400' : ''}`}>
            {task.topic}
          </h3>
        </div>
        <button
          onClick={() => onStatusChange(task.id, isCompleted ? Status.Pending : Status.Completed)}
          className={`transition-colors ${isCompleted ? 'text-emerald-500' : 'text-stone-300 hover:text-emerald-500'}`}
        >
          <CheckCircle2 size={28} />
        </button>
      </div>

      {/* Sub-topics details */}
      <ul className="list-disc list-inside text-sm text-stone-600 mb-4 pl-1">
        {task.details.map((detail, idx) => (
          <li key={idx} className={isCompleted ? 'line-through opacity-50' : ''}>{detail}</li>
        ))}
      </ul>

      {/* Time Control */}
      <div className="bg-stone-50 p-3 rounded-lg border border-stone-100">
        <div className="flex justify-between items-center mb-2 text-sm">
          <div className="flex items-center gap-1 text-stone-600">
            <Clock size={14} />
            <span>Time Spent:</span>
          </div>
          <div className={`font-mono font-bold ${isOverTime ? 'text-amber-600' : 'text-stone-700'}`}>
            {task.actualMinutes} / {task.estimatedMinutes} min
          </div>
        </div>
        
        <input
          type="range"
          min="0"
          max={Math.max(task.estimatedMinutes * 1.5, task.actualMinutes + 30)}
          step="15"
          value={task.actualMinutes}
          onChange={(e) => onTimeUpdate(task.id, parseInt(e.target.value))}
          className="w-full h-2 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
          disabled={isCompleted}
        />
        
        <div className="flex justify-between mt-1 text-xs text-stone-400">
          <span>0m</span>
          <span>Est. {task.estimatedMinutes}m</span>
          <span>Max</span>
        </div>
      </div>

      {/* Actions */}
      {!isCompleted && (
        <div className="flex justify-end mt-3 gap-2">
           {task.actualMinutes < task.estimatedMinutes && (
             <div className="flex items-center gap-1 text-xs text-amber-600 mr-auto bg-amber-50 px-2 py-1 rounded">
               <AlertCircle size={12} />
               <span>{task.estimatedMinutes - task.actualMinutes}m remaining</span>
             </div>
           )}
           
          <button 
            onClick={() => onDefer(task.id)}
            className="flex items-center gap-1 text-xs font-semibold text-amber-700 hover:text-amber-900 bg-amber-50 hover:bg-amber-100 px-3 py-1.5 rounded-md transition-colors"
            title="Move unfinished portion to tomorrow"
          >
            <ArrowRightCircle size={14} />
            Defer to Next Day
          </button>
        </div>
      )}
    </div>
  );
};

export default TaskCard;