import { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { breakDownTask } from '../services/aiService';
import { db } from '../db/db';
import { Loader2, Sparkles, ArrowRight, Command } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

export function TaskInput() {
  const { apiKey, userContext } = useApp();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleBreakdown = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!apiKey || !userContext) {
      setError("Please ensure API Key and User Context are set.");
      return;
    }

    setIsGenerating(true);
    setError(null);

    try {
      const subtasksData = await breakDownTask(apiKey, userContext, title, description);
      
      const subtasks = subtasksData.map(st => ({
        ...st,
        id: uuidv4(),
        isCompleted: false
      }));

      await db.tasks.add({
        id: uuidv4(),
        title,
        description,
        createdAt: Date.now(),
        status: 'pending',
        subtasks
      });

      setTitle('');
      setDescription('');
      setIsExpanded(false);
    } catch (err) {
      console.error(err);
      setError("Failed to generate breakdown. Please check your API key and try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  if (!apiKey || !userContext) return null;

  return (
    <div className={`glass-panel rounded-xl transition-all duration-300 ${isExpanded ? 'p-4 ring-1 ring-indigo-500/50 bg-slate-800/60' : 'p-1.5'}`}>
      <form onSubmit={handleBreakdown}>
        <div className="relative flex items-center w-full">
          <div className={`absolute left-3.5 p-1 rounded-md transition-colors flex items-center justify-center ${isExpanded ? 'bg-indigo-500/20 text-indigo-400' : 'text-slate-500'}`}>
            <Command className="w-4 h-4" />
          </div>
          
          <input
            id="taskTitle"
            name="taskTitle"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onFocus={() => setIsExpanded(true)}
            placeholder="What task do you need to break down?"
            className={`w-full bg-transparent border-none outline-none text-white placeholder:text-slate-500 transition-all ${isExpanded ? 'pl-12 text-lg font-medium py-2' : 'pl-12 py-3 text-sm'}`}
            required
            autoComplete="off"
          />
          
          {!isExpanded && (
            <button 
              type="button"
              className="absolute right-1.5 p-1.5 bg-white/10 hover:bg-white/20 rounded-lg text-slate-300 transition-colors flex items-center justify-center"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {isExpanded && (
          <div className="mt-4 pl-12 animate-in fade-in slide-in-from-top-1 duration-200">
            <textarea
              id="taskDescription"
              name="taskDescription"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add extra details, context, or constraints..."
              className="w-full bg-slate-950/50 rounded-lg border border-white/5 p-3 text-xs text-slate-300 placeholder:text-slate-600 outline-none focus:border-indigo-500/30 min-h-[80px] resize-none mb-4"
            />
            
            {error && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-xs mb-4">
                {error}
              </div>
            )}

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsExpanded(false)}
                className="px-3 py-2 text-slate-400 hover:text-white text-xs font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isGenerating}
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-lg transition-all shadow-lg shadow-indigo-500/25 flex items-center gap-2 font-bold disabled:opacity-50 disabled:cursor-not-allowed text-xs"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    Generate Plan
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
