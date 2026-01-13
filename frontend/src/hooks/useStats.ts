import { useState, useEffect } from 'react';
import { StatsData } from '../types/student';
import { StudentService } from '../services/api';

interface UseStatsReturn {
  stats: StatsData | null;
  loading: boolean;
  error: string | null;
  fetchStats: () => Promise<void>;
}

export const useStats = (): UseStatsReturn => {
  const [stats, setStats] = useState<StatsData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await StudentService.getStats();
      setStats(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : '获取统计信息失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return {
    stats,
    loading,
    error,
    fetchStats,
  };
};