import { useState, useEffect, useCallback } from 'react';
import { PortfolioData, defaultPortfolio } from '@/types/portfolio';

const STORAGE_KEY = 'portfolio-builder-data';

export function usePortfolio() {
  const [data, setData] = useState<PortfolioData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? { ...defaultPortfolio, ...JSON.parse(saved) } : defaultPortfolio;
    } catch {
      return defaultPortfolio;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  const updateField = useCallback(<K extends keyof PortfolioData>(key: K, value: PortfolioData[K]) => {
    setData(prev => ({ ...prev, [key]: value }));
  }, []);

  const addProject = useCallback(() => {
    setData(prev => ({
      ...prev,
      projects: [...prev.projects, { id: Date.now().toString(), title: '', description: '' }],
    }));
  }, []);

  const updateProject = useCallback((id: string, field: 'title' | 'description', value: string) => {
    setData(prev => ({
      ...prev,
      projects: prev.projects.map(p => p.id === id ? { ...p, [field]: value } : p),
    }));
  }, []);

  const removeProject = useCallback((id: string) => {
    setData(prev => ({
      ...prev,
      projects: prev.projects.filter(p => p.id !== id),
    }));
  }, []);

  const resetData = useCallback(() => setData(defaultPortfolio), []);

  return { data, updateField, addProject, updateProject, removeProject, resetData };
}
