import { useApp } from './contexts/AppContext';
import { ApiKeyInput } from './components/ApiKeyInput';
import { UserContextInput } from './components/UserContextInput';
import { TaskInput } from './components/TaskInput';
import { TaskList } from './components/TaskList';
import { LogOut, Sparkles } from 'lucide-react';

function App() {
  const { isLoading, apiKey, setApiKey } = useApp();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-200">
        <div className="flex flex-col items-center gap-4">
          <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
          <div className="text-xs font-medium tracking-widest text-indigo-400">LOADING</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen text-slate-50 font-sans selection:bg-indigo-500/30 selection:text-indigo-200">
      <div className="bg-nebula" />
      
      {!apiKey ? (
        <div className="min-h-screen flex items-center justify-center p-6">
          <ApiKeyInput />
        </div>
      ) : (
        <div className="max-w-6xl mx-auto p-6 lg:p-10">
          {/* Header */}
          <header className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-500/10 rounded-lg border border-indigo-500/20 shadow-lg shadow-indigo-500/10">
                <Sparkles className="w-5 h-5 text-indigo-400" />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight text-white leading-none">
                  Task Breakdown AI
                </h1>
                <p className="text-[11px] text-slate-400 font-medium mt-1.5 uppercase tracking-wider">Intelligent Project Manager</p>
              </div>
            </div>
            <button 
              onClick={() => {
                if(confirm('Are you sure you want to remove your API Key?')) setApiKey('');
              }}
              className="text-slate-500 hover:text-red-400 transition-colors p-2 hover:bg-white/5 rounded-lg"
              title="Reset API Key"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </header>

          {/* Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Sidebar (Left) */}
            <aside className="lg:col-span-4 space-y-6 sticky top-8">
              <UserContextInput />
              
              {/* Info Card */}
              <div className="glass-panel p-5 rounded-xl">
                <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">About</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  This tool uses Gemini AI to break down complex tasks into 15-minute actionable steps based on your specific role and context.
                </p>
              </div>
            </aside>

            {/* Main Content (Right) */}
            <main className="lg:col-span-8 space-y-6">
              <TaskInput />
              
              <div className="space-y-4">
                <div className="flex items-center justify-between px-1">
                  <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Active Tasks</h2>
                </div>
                <TaskList />
              </div>
            </main>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
