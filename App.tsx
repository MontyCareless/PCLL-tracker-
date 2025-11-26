
import React, { useState, useEffect } from 'react';
import { DaySchedule, Task, Status, Subject } from './types';
import { initialSchedule } from './data/syllabus';
import TaskCard from './components/TaskCard';
import WeightAdjuster from './components/WeightAdjuster';
import { Calendar, BookOpen, GraduationCap, ChevronLeft, ChevronRight, BarChart3 } from 'lucide-react';

const App: React.FC = () => {
  const [schedule, setSchedule] = useState<DaySchedule[]>(initialSchedule);
  const [currentDayIdx, setCurrentDayIdx] = useState(0);
  
  // Load from local storage if available
  useEffect(() => {
    const saved = localStorage.getItem('pcll-revision-v1');
    if (saved) {
      setSchedule(JSON.parse(saved));
    }
  }, []);

  // Save to local storage on change
  useEffect(() => {
    localStorage.setItem('pcll-revision-v1', JSON.stringify(schedule));
  }, [schedule]);

  const handleTimeUpdate = (dayIndex: number, taskId: string, minutes: number) => {
    const newSchedule = [...schedule];
    const task = newSchedule[dayIndex].tasks.find(t => t.id === taskId);
    if (task) {
      task.actualMinutes = minutes;
      setSchedule(newSchedule);
    }
  };

  const handleStatusChange = (dayIndex: number, taskId: string, status: Status) => {
    const newSchedule = [...schedule];
    const task = newSchedule[dayIndex].tasks.find(t => t.id === taskId);
    if (task) {
      task.status = status;
      if (status === Status.Completed && task.actualMinutes === 0) {
        // If marking complete without logging time, assume estimated time was used
        task.actualMinutes = task.estimatedMinutes; 
      }
      setSchedule(newSchedule);
    }
  };

  const handleDefer = (dayIndex: number, taskId: string) => {
    if (dayIndex >= schedule.length - 1) {
      alert("This is the last day! You must finish it today (or work overtime).");
      return;
    }

    const newSchedule = [...schedule];
    const currentDayTasks = newSchedule[dayIndex].tasks;
    const taskIndex = currentDayTasks.findIndex(t => t.id === taskId);
    
    if (taskIndex === -1) return;

    const task = currentDayTasks[taskIndex];
    const remainingTime = Math.max(30, task.estimatedMinutes - task.actualMinutes);

    const newTask: Task = {
      ...task,
      id: `${task.id}-deferred-${Date.now()}`,
      topic: `(Cont.) ${task.topic}`,
      estimatedMinutes: remainingTime,
      actualMinutes: 0,
      status: Status.Pending
    };

    task.status = Status.Completed; 
    task.details.push(`[Deferred ${remainingTime}m to next day]`);

    newSchedule[dayIndex + 1].tasks.unshift(newTask);
    setSchedule(newSchedule);
  };

  // --- INTENSITY ADJUSTMENT LOGIC ---
  const handleIntensityAdjust = (subject: Subject, direction: 'increase' | 'decrease') => {
    const newSchedule = [...schedule];
    const currentDay = newSchedule[currentDayIdx];

    if (direction === 'decrease') {
      // PUSH LOGIC: Find the last task of this subject today and move it to tomorrow
      if (currentDayIdx >= newSchedule.length - 1) {
        alert("Cannot defer tasks from the last day.");
        return;
      }
      
      // Find index of the last incomplete task of this subject
      // We iterate backwards to find the one at the bottom of the list
      let taskToMoveIndex = -1;
      for (let i = currentDay.tasks.length - 1; i >= 0; i--) {
        const t = currentDay.tasks[i];
        if (t.subject === subject && t.status !== Status.Completed) {
          taskToMoveIndex = i;
          break;
        }
      }

      if (taskToMoveIndex !== -1) {
        const [taskToMove] = currentDay.tasks.splice(taskToMoveIndex, 1);
        // Add to the TOP of next day so it's prioritized
        newSchedule[currentDayIdx + 1].tasks.unshift(taskToMove);
        setSchedule(newSchedule);
      } else {
        alert(`No active ${subject} tasks to push!`);
      }

    } else {
      // PULL LOGIC: Find the first task of this subject in FUTURE days and move it to today
      let taskFound = false;
      
      // Look through future days sequentially
      for (let d = currentDayIdx + 1; d < newSchedule.length; d++) {
        const futureDay = newSchedule[d];
        // Find the first occurrence of this subject that isn't completed
        const taskIndex = futureDay.tasks.findIndex(t => t.subject === subject && t.status !== Status.Completed);
        
        if (taskIndex !== -1) {
          const [taskToMove] = futureDay.tasks.splice(taskIndex, 1);
          // Add to the BOTTOM of current day
          currentDay.tasks.push(taskToMove);
          taskFound = true;
          break; // Only move one at a time per click to avoid chaos
        }
      }
      
      if (taskFound) {
        setSchedule(newSchedule);
      } else {
        alert(`No more ${subject} tasks found in future schedules!`);
      }
    }
  };

  const currentDay = schedule[currentDayIdx];
  
  // Stats for the day
  const totalEstimated = currentDay.tasks.reduce((acc, t) => acc + t.estimatedMinutes, 0);
  const totalActual = currentDay.tasks.reduce((acc, t) => acc + t.actualMinutes, 0);
  const completedTasks = currentDay.tasks.filter(t => t.status === Status.Completed).length;
  const progressPercentage = Math.min(100, Math.round((totalActual / Math.max(1, totalEstimated)) * 100)) || 0;

  return (
    <div className="min-h-screen pb-10 bg-stone-50">
      {/* Header */}
      <header className="bg-white border-b border-stone-200 sticky top-0 z-20 shadow-sm">
        <div className="max-w-md mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold text-stone-800 flex items-center gap-2">
              <GraduationCap className="text-amber-500" />
              PCLL Planner
            </h1>
            <p className="text-xs text-stone-500">7 Days to Victory</p>
          </div>
          <div className="text-right">
             <div className="text-xs font-semibold text-stone-400 uppercase tracking-wider">Day Progress</div>
             <div className="text-lg font-bold text-amber-600">{completedTasks}/{currentDay.tasks.length} Done</div>
          </div>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 pt-6">
        
        {/* Navigation */}
        <div className="flex items-center justify-between mb-6 bg-white p-2 rounded-2xl shadow-sm border border-stone-100">
          <button 
            onClick={() => setCurrentDayIdx(Math.max(0, currentDayIdx - 1))}
            disabled={currentDayIdx === 0}
            className="p-2 hover:bg-stone-100 rounded-xl disabled:opacity-30 transition-colors text-stone-600"
          >
            <ChevronLeft />
          </button>
          <div className="text-center">
            <h2 className="font-bold text-stone-800 text-lg">{currentDay.dateLabel}</h2>
            <div className="text-xs text-stone-500 flex items-center justify-center gap-1">
               <Calendar size={12} />
               <span>{totalEstimated} mins planned</span>
            </div>
          </div>
          <button 
            onClick={() => setCurrentDayIdx(Math.min(schedule.length - 1, currentDayIdx + 1))}
            disabled={currentDayIdx === schedule.length - 1}
            className="p-2 hover:bg-stone-100 rounded-xl disabled:opacity-30 transition-colors text-stone-600"
          >
            <ChevronRight />
          </button>
        </div>

        {/* Daily Stats Bar */}
        <div className="bg-amber-900 text-white p-4 rounded-2xl mb-6 shadow-lg relative overflow-hidden">
           <div className="absolute top-0 right-0 -mt-2 -mr-2 w-20 h-20 bg-amber-800 rounded-full opacity-20 blur-xl"></div>
           <div className="relative z-10">
             <div className="flex justify-between items-end mb-2">
                <div>
                  <p className="text-amber-200 text-xs mb-1">Time Allocated</p>
                  <p className="text-2xl font-bold">{(totalEstimated / 60).toFixed(1)} hrs</p>
                </div>
                <div className="text-right">
                  <p className="text-amber-200 text-xs mb-1">Time Spent</p>
                  <p className="text-xl font-bold">{(totalActual / 60).toFixed(1)} hrs</p>
                </div>
             </div>
             {/* Progress Bar */}
             <div className="w-full bg-amber-950/30 h-3 rounded-full overflow-hidden backdrop-blur-sm">
               <div 
                 className="bg-amber-400 h-full rounded-full transition-all duration-500 ease-out"
                 style={{ width: `${progressPercentage}%` }}
               ></div>
             </div>
             <div className="flex justify-between mt-1">
                <span className="text-[10px] text-amber-300">Keep going!</span>
                <span className="text-[10px] text-amber-300">{progressPercentage}%</span>
             </div>
           </div>
        </div>

        {/* Weight Adjuster */}
        <WeightAdjuster 
          currentDay={currentDay} 
          allDays={schedule} 
          onAdjust={handleIntensityAdjust} 
        />

        {/* Task List */}
        <div className="space-y-4">
          {currentDay.tasks.length > 0 ? (
            currentDay.tasks.map((task) => (
              <TaskCard 
                key={task.id} 
                task={task} 
                onTimeUpdate={(id, min) => handleTimeUpdate(currentDayIdx, id, min)}
                onStatusChange={(id, status) => handleStatusChange(currentDayIdx, id, status)}
                onDefer={(id) => handleDefer(currentDayIdx, id)}
              />
            ))
          ) : (
            <div className="text-center py-12 text-stone-400 bg-white rounded-xl border border-stone-200 border-dashed">
              <BookOpen size={48} className="mx-auto mb-4 opacity-20" />
              <p className="text-sm font-medium">No tasks scheduled for today.</p>
              <p className="text-xs mt-1">Use the adjuster above to pull tasks from future days.</p>
            </div>
          )}
        </div>
        
        {/* Footer Stats */}
        <div className="mt-8 mb-4 p-4 bg-stone-100 rounded-xl flex items-center justify-center gap-2 text-stone-500 text-sm">
          <BarChart3 size={16} />
          <span>Good luck on your exams!</span>
        </div>

      </main>
    </div>
  );
};

export default App;
