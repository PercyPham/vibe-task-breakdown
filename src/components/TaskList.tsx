import { useLiveQuery } from 'dexie-react-hooks';
import { db, type Task } from '../db/db';
import { CheckCircle2, Circle, Clock, Trash2, ChevronDown, ChevronRight } from 'lucide-react';
import { useState } from 'react';

export function TaskList() {
  const tasks = useLiveQuery(() => db.tasks.orderBy('createdAt').reverse().toArray());

  if (!tasks) return null;

  if (tasks.length === 0) {
    return (
      <div className="text-center py-16 glass-panel rounded-xl border-dashed border-slate-800">
        <p className="text-slate-500 text-sm font-medium">Your workspace is empty.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {tasks.map(task => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  );
}

function TaskCard({ task }: { task: Task }) {
  const [isExpanded, setIsExpanded] = useState(true);

  const toggleSubtask = async (subtaskId: string, currentStatus: boolean) => {
    const updatedSubtasks = task.subtasks.map(st => 
      st.id === subtaskId ? { ...st, isCompleted: !currentStatus } : st
    );
    
    const allDone = updatedSubtasks.every(st => st.isCompleted);
    
    await db.tasks.update(task.id, { 
      subtasks: updatedSubtasks,
      status: allDone ? 'completed' : 'pending'
    });
  };

  const deleteTask = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this task?')) {
      await db.tasks.delete(task.id);
    }
  };

  const completedCount = task.subtasks.filter(st => st.isCompleted).length;
  const totalCount = task.subtasks.length;
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;
  const isAllDone = progress === 100;

  return (
    <div className={`glass-panel rounded-xl overflow-hidden transition-all duration-300 ${isAllDone ? 'opacity-60' : ''}`}>
      {/* Header */}
      <div 
        onClick={() => setIsExpanded(!isExpanded)}
        className="p-4 flex items-center gap-4 cursor-pointer hover:bg-white/5 transition-colors group"
      >
        <div className={`p-1 rounded-md transition-colors ${isExpanded ? 'bg-white/10 text-white' : 'text-slate-500'}`}>
          {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        </div>

        <div className="flex-1 min-w-0 flex flex-col gap-1.5">
          <div className="flex items-center gap-3">
            <h3 className={`text-sm font-semibold truncate ${isAllDone ? 'text-emerald-400 line-through' : 'text-slate-200'}`}>
              {task.title}
            </h3>
            {isAllDone && (
              <span className="px-1.5 py-0.5 bg-emerald-500/10 text-emerald-400 text-[9px] font-bold rounded border border-emerald-500/20 uppercase tracking-wider">
                Done
              </span>
            )}
          </div>
          
          {/* Mini Progress Bar */}
          <div className="flex items-center gap-3 w-full max-w-[200px]">
            <div className="flex-1 h-1 bg-slate-800 rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-700 ${isAllDone ? 'bg-emerald-500' : 'bg-indigo-500'}`}
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-[10px] text-slate-500 font-mono">{Math.round(progress)}%</span>
          </div>
        </div>
        
        <button 
          onClick={deleteTask} 
          className="text-slate-600 hover:text-red-400 transition-colors p-2 hover:bg-white/5 rounded-md opacity-0 group-hover:opacity-100"
          title="Delete Task"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
      
      {/* Subtasks */}
      {isExpanded && (
        <div className="border-t border-white/5 bg-slate-950/30">
          {task.description && (
            <div className="px-12 py-3 border-b border-white/5">
              <p className="text-xs text-slate-400 leading-relaxed">{task.description}</p>
            </div>
          )}
          <div className="divide-y divide-white/5">
            {task.subtasks.map(subtask => (
              <div 
                key={subtask.id} 
                className={`flex items-center gap-3 px-4 py-3 transition-all group ${
                  subtask.isCompleted 
                    ? 'bg-emerald-500/5' 
                    : 'hover:bg-white/5'
                }`}
              >
                <button 
                  onClick={() => toggleSubtask(subtask.id, subtask.isCompleted)}
                  className={`flex-shrink-0 transition-all duration-300 ${
                    subtask.isCompleted ? 'text-emerald-500' : 'text-slate-600 group-hover:text-indigo-400'
                  }`}
                >
                  {subtask.isCompleted ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
                </button>
                
                <div className="flex-1 min-w-0">
                  <p className={`text-xs font-medium transition-colors truncate ${
                    subtask.isCompleted ? 'text-slate-500 line-through' : 'text-slate-300'
                  }`}>
                    {subtask.title}
                  </p>
                </div>
                
                <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-mono bg-slate-900/50 px-1.5 py-0.5 rounded border border-white/5">
                  <Clock className="w-3 h-3" />
                  {subtask.estimatedTime}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
