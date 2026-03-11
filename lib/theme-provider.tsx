'use client';

import React, { createContext, useContext, useEffect } from 'react';

interface ThemeContextType {
  primaryColor: string;
  secondaryColor: string;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ 
  children, 
  primaryColor = '#ef4444', 
  secondaryColor = '#ffffff' 
}: { 
  children: React.ReactNode;
  primaryColor?: string;
  secondaryColor?: string;
}) {
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--primary', primaryColor);
    root.style.setProperty('--secondary', secondaryColor);
    
    // Generate some variants if needed
    root.style.setProperty('--primary-foreground', '#ffffff');
  }, [primaryColor, secondaryColor]);

  return (
    <ThemeContext.Provider value={{ primaryColor, secondaryColor }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
};
