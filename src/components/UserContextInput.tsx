import { useState, useEffect } from 'react';
import { useApp } from '../contexts/AppContext';
import { User, Edit2, Check, X } from 'lucide-react';

export function UserContextInput() {
  const { userContext, setUserContext } = useApp();
  const [input, setInput] = useState(userContext || '');
  const [isEditing, setIsEditing] = useState(!userContext);

  useEffect(() => {
    if (userContext) setInput(userContext);
  }, [userContext]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setUserContext(input);
    setIsEditing(false);
  };

  if (!isEditing && userContext) {
    return (
      <div className="glass-panel p-5 rounded-xl group relative overflow-hidden border border-white/5">
        <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 opacity-50" />
        
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-purple-500/10 rounded-md border border-purple-500/20">
              <User className="w-3.5 h-3.5 text-purple-400" />
            </div>
            <h3 className="text-xs font-bold text-white tracking-wide uppercase">My Context</h3>
          </div>
          <button 
            onClick={() => setIsEditing(true)}
            className="text-slate-500 hover:text-white p-1 hover:bg-white/10 rounded-md transition-all"
            title="Edit Context"
          >
            <Edit2 className="w-3.5 h-3.5" />
          </button>
        </div>
        
        <p className="text-xs text-slate-300 leading-relaxed font-medium line-clamp-4">
          {userContext}
        </p>
      </div>
    );
  }

  return (
    <div className="glass-panel p-5 rounded-xl border-purple-500/30 shadow-purple-900/10">
      <div className="flex items-center gap-2 mb-3">
        <div className="p-1.5 bg-purple-500/20 rounded-md">
          <User className="w-3.5 h-3.5 text-purple-400" />
        </div>
        <h2 className="text-sm font-bold text-white">Set Context</h2>
      </div>
      
      <form onSubmit={handleSubmit}>
        <textarea
          id="userContext"
          name="userContext"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="I am a software engineer working on..."
          className="w-full p-3 rounded-lg glass-input outline-none min-h-[100px] resize-none mb-3 text-xs leading-relaxed"
          required
        />
        <div className="flex justify-end gap-2">
          {userContext && (
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-white/5 rounded-md transition-colors"
              title="Cancel"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="submit"
            className="bg-purple-600 hover:bg-purple-500 text-white px-3 py-1.5 rounded-lg transition-all shadow-lg shadow-purple-500/25 flex items-center gap-1.5 text-xs font-bold"
          >
            <Check className="w-3.5 h-3.5" />
            Save
          </button>
        </div>
      </form>
    </div>
  );
}
