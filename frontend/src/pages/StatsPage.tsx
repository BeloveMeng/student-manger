import { StatsDashboard } from '../components/StatsDashboard';

export const StatsPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">数据统计</h1>
        <p className="text-sm text-gray-600 mt-1">
          查看学生数据的统计分析和趋势
        </p>
      </div>
      
      <StatsDashboard />
    </div>
  );
};