import { BookOpen, Users } from 'lucide-react';
import { useStats } from '../hooks/useStats';

export const MajorsPage = () => {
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

  const majors = [
    { name: '计算机科学与技术', description: '培养计算机理论和应用技术人才', duration: '4年', courses: ['数据结构', '算法设计', '操作系统', '计算机网络'] },
    { name: '软件工程', description: '培养软件开发和项目管理人才', duration: '4年', courses: ['软件工程', '数据库系统', '软件测试', '项目管理'] },
    { name: '电子信息工程', description: '培养电子技术和信息系统人才', duration: '4年', courses: ['电路分析', '信号处理', '通信原理', '数字电路'] },
    { name: '数据科学与大数据技术', description: '培养数据分析和处理人才', duration: '4年', courses: ['数据挖掘', '机器学习', '大数据技术', '统计分析'] },
    { name: '人工智能', description: '培养AI算法和应用开发人才', duration: '4年', courses: ['深度学习', '自然语言处理', '计算机视觉', '机器人学'] },
    { name: '网络工程', description: '培养网络技术和安全管理人才', duration: '4年', courses: ['网络协议', '网络安全', '网络管理', '云计算'] },
    { name: '信息安全', description: '培养信息安全和密码学人才', duration: '4年', courses: ['密码学', '网络安全', '安全协议', '渗透测试'] },
    { name: '物联网工程', description: '培养物联网系统开发人才', duration: '4年', courses: ['传感器技术', '嵌入式系统', '物联网协议', '智能硬件'] },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">专业管理</h1>
        <p className="text-sm text-gray-600 mt-1">
          管理学校开设的专业和课程信息
        </p>
      </div>

      {/* 专业统计 */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-lg bg-blue-50 text-blue-600">
                <BookOpen className="h-6 w-6" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">专业总数</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {stats.majors.length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-lg bg-green-50 text-green-600">
                <Users className="h-6 w-6" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">学生总数</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {stats.totalStudents}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-lg bg-purple-50 text-purple-600">
                <BookOpen className="h-6 w-6" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">平均学生数</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {Math.round(stats.totalStudents / stats.majors.length)}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 专业列表 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {majors.map((major, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {major.name}
                </h3>
                <p className="text-sm text-gray-600 mt-1">{major.description}</p>
              </div>
              <span className="text-sm text-gray-500">{major.duration}</span>
            </div>
            
            {stats && stats.majorStats[major.name] && (
              <div className="mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">学生人数</span>
                  <span className="font-medium text-gray-900">
                    {stats.majorStats[major.name]} 人
                  </span>
                </div>
                <div className="mt-2 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary-500 h-2 rounded-full"
                    style={{
                      width: `${(stats.majorStats[major.name] / stats.totalStudents) * 100}%`,
                    }}
                  ></div>
                </div>
              </div>
            )}

            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-2">主要课程</h4>
              <div className="flex flex-wrap gap-2">
                {major.courses.map((course, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};