'use client';
import { createContext, ReactNode, useContext, useState } from 'react';

export const searchContext = createContext({
  searchQuery: '',
  setSearchQuery: (_result: string) => {
    // Default empty implementation
  },
});

export const useSearch = () => useContext(searchContext);

export function SearchProvider({ children }: { children: ReactNode }) {
  const [searchQuery, setSearchQuery] = useState<string>('');
  return (
    <searchContext.Provider value={{ searchQuery, setSearchQuery }}>
      {children}
    </searchContext.Provider>
  );
}
