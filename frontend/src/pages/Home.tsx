import { Link } from 'react-router-dom';
import { Users, PlusCircle, BarChart3, BookOpen } from 'lucide-react';
import { useStats } from '../hooks/useStats';

export const Home = () => {
  const { stats } = useStats();

  const features = [
    {
      title: '学生管理',
      description: '查看、添加、编辑和删除学生信息',
      icon: Users,
      href: '/students',
      color: 'bg-blue-500',
    },
    {
      title: '添加学生',
      description: '快速添加新的学生记录',
      icon: PlusCircle,
      href: '/students/new',
      color: 'bg-green-500',
    },
    {
      title: '数据统计',
      description: '查看学生数据的统计分析',
      icon: BarChart3,
      href: '/stats',
      color: 'bg-purple-500',
    },
    {
      title: '专业管理',
      description: '管理专业和课程信息',
      icon: BookOpen,
      href: '/majors',
      color: 'bg-yellow-500',
    },
  ];

  return (
    <div className="space-y-8">
      {/* 欢迎区域 */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">欢迎使用学生管理系统</h1>
        <p className="text-blue-100">高效管理学生信息，提升教学管理效率</p>
      </div>

      {/* 统计概览 */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-lg bg-blue-50 text-blue-600">
                <Users className="h-6 w-6" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">总学生数</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {stats.totalStudents}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-lg bg-green-50 text-green-600">
                <BookOpen className="h-6 w-6" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">在读学生</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {stats.statusStats['在读'] || 0}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-lg bg-purple-50 text-purple-600">
                <BarChart3 className="h-6 w-6" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">平均GPA</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {stats.averageGPA.toFixed(2)}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-lg bg-yellow-50 text-yellow-600">
                <Users className="h-6 w-6" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">专业数量</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {stats.majors.length}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 功能卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => (
          <Link
            key={index}
            to={feature.href}
            className="bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow duration-200 p-6 group"
          >
            <div className={`${feature.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
              <feature.icon className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {feature.title}
            </h3>
            <p className="text-sm text-gray-600">{feature.description}</p>
          </Link>
        ))}
      </div>

      {/* 快速操作 */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">快速操作</h2>
        <div className="flex flex-wrap gap-4">
          <Link
            to="/students/new"
            className="btn btn-primary flex items-center space-x-2"
          >
            <PlusCircle className="h-4 w-4" />
            <span>添加新学生</span>
          </Link>
          <Link
            to="/students"
            className="btn btn-secondary flex items-center space-x-2"
          >
            <Users className="h-4 w-4" />
            <span>查看学生列表</span>
          </Link>
          <Link
            to="/stats"
            className="btn btn-secondary flex items-center space-x-2"
          >
            <BarChart3 className="h-4 w-4" />
            <span>查看统计</span>
          </Link>
        </div>
      </div>
    </div>
  );
};