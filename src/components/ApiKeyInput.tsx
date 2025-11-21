import { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { Key, ShieldCheck } from 'lucide-react';

export function ApiKeyInput() {
  const { apiKey, setApiKey } = useApp();
  const [input, setInput] = useState(apiKey || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setApiKey(input);
  };

  if (apiKey) return null;

  return (
    <div className="w-full max-w-md glass-card p-8 rounded-2xl animate-in fade-in zoom-in duration-500">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-blue-500/20 rounded-xl">
          <Key className="w-6 h-6 text-blue-400" />
        </div>
        <h2 className="text-2xl font-bold text-white">API Access</h2>
      </div>
      
      <p className="text-slate-300 mb-6 text-sm leading-relaxed">
        To use the AI breakdown features, please provide your Gemini API key. 
        <br />
        <span className="flex items-center gap-1.5 mt-2 text-xs text-emerald-400 font-medium bg-emerald-500/10 w-fit px-2 py-1 rounded">
          <ShieldCheck className="w-3 h-3" />
          Stored locally on your device
        </span>
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="relative">
          <input
            id="apiKey"
            name="apiKey"
            type="password"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="AIzaSy..."
            className="w-full p-4 rounded-xl glass-input outline-none transition-all placeholder:text-slate-500 text-sm font-mono"
            required
            autoComplete="off"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium py-3.5 rounded-xl transition-all shadow-lg shadow-blue-500/25 active:scale-[0.98]"
        >
          Save Key
        </button>
      </form>
    </div>
  );
}
