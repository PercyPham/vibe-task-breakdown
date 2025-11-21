import React, { createContext, useContext } from 'react';
import { db } from '../db/db';
import { useLiveQuery } from 'dexie-react-hooks';

interface AppContextType {
  apiKey: string | null;
  userContext: string | null;
  setApiKey: (key: string) => Promise<void>;
  setUserContext: (context: string) => Promise<void>;
  isLoading: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  // useLiveQuery(querier, deps, defaultResult)
  // We use 'null' as the default result to represent "loading".
  // If the query finishes and returns 'undefined', it means the record doesn't exist (not loading).
  const settings = useLiveQuery(() => db.settings.get('user_settings'), [], null);
  
  const isLoading = settings === null;
  
  const setApiKey = async (key: string) => {
    await db.settings.put({ 
      id: 'user_settings', 
      apiKey: key, 
      userContext: settings?.userContext || '' 
    });
  };

  const setUserContext = async (context: string) => {
    await db.settings.put({ 
      id: 'user_settings', 
      apiKey: settings?.apiKey || '', 
      userContext: context 
    });
  };

  return (
    <AppContext.Provider value={{ 
      apiKey: settings?.apiKey || null, 
      userContext: settings?.userContext || null, 
      setApiKey, 
      setUserContext,
      isLoading
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
