import { Users, BookOpen, Award, TrendingUp } from 'lucide-react';
import { useStats } from '../hooks/useStats';

export const StatsDashboard = () => {
  const { stats, loading, error } = useStats();

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-800">{error}</p>
      </div>
    );
  }

  if (!stats) return null;

  const StatCard = ({ 
    title, 
    value, 
    icon: Icon, 
    color = 'blue',
    description 
  }: { 
    title: string; 
    value: string | number; 
    icon: any; 
    color?: 'blue' | 'green' | 'yellow' | 'purple';
    description?: string;
  }) => {
    const colorClasses = {
      blue: 'bg-blue-50 text-blue-600',
      green: 'bg-green-50 text-green-600',
      yellow: 'bg-yellow-50 text-yellow-600',
      purple: 'bg-purple-50 text-purple-600',
    };

    return (
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="flex items-center">
          <div className={`p-3 rounded-lg ${colorClasses[color]}`}>
            <Icon className="h-6 w-6" />
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="text-2xl font-semibold text-gray-900">{value}</p>
            {description && (
              <p className="text-xs text-gray-500 mt-1">{description}</p>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* 总体统计 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="总学生数"
          value={stats.totalStudents}
          icon={Users}
          color="blue"
          description="当前在校学生总数"
        />
        <StatCard
          title="在读学生"
          value={stats.statusStats['在读'] || 0}
          icon={BookOpen}
          color="green"
          description="正在就读的学生数量"
        />
        <StatCard
          title="平均GPA"
          value={stats.averageGPA.toFixed(2)}
          icon={Award}
          color="yellow"
          description="所有学生的平均绩点"
        />
        <StatCard
          title="专业数量"
          value={stats.majors.length}
          icon={TrendingUp}
          color="purple"
          description="开设的专业总数"
        />
      </div>

      {/* 状态分布 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">学生状态分布</h3>
          <div className="space-y-3">
            {Object.entries(stats.statusStats).map(([status, count]) => (
              <div key={status} className="flex items-center justify-between">
                <span className="text-sm text-gray-600">{status}</span>
                <div className="flex items-center space-x-2">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary-500 h-2 rounded-full"
                      style={{
                        width: `${(count / stats.totalStudents) * 100}%`,
                      }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium text-gray-900 w-8">
                    {count}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">性别分布</h3>
          <div className="space-y-3">
            {Object.entries(stats.genderStats).map(([gender, count]) => (
              <div key={gender} className="flex items-center justify-between">
                <span className="text-sm text-gray-600">{gender}</span>
                <div className="flex items-center space-x-2">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary-500 h-2 rounded-full"
                      style={{
                        width: `${(count / stats.totalStudents) * 100}%`,
                      }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium text-gray-900 w-8">
                    {count}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 专业统计 */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">专业分布</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(stats.majorStats)
            .sort(([, a], [, b]) => b - a)
            .map(([major, count]) => (
              <div key={major} className="border border-gray-200 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-2">{major}</h4>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary-600">
                    {count}
                  </span>
                  <span className="text-sm text-gray-500">
                    {((count / stats.totalStudents) * 100).toFixed(1)}%
                  </span>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};