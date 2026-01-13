import { Link, useLocation } from 'react-router-dom';
import { 
  Users, 
  BarChart3, 
  PlusCircle, 
  Home,
  BookOpen,
  Settings
} from 'lucide-react';
import { clsx } from 'clsx';

interface SidebarProps {
  sidebarOpen: boolean;
}

const navigation = [
  { name: '首页', href: '/', icon: Home },
  { name: '学生列表', href: '/students', icon: Users },
  { name: '添加学生', href: '/students/new', icon: PlusCircle },
  { name: '统计分析', href: '/stats', icon: BarChart3 },
  { name: '专业管理', href: '/majors', icon: BookOpen },
  { name: '系统设置', href: '/settings', icon: Settings },
];

export const Sidebar = ({ sidebarOpen }: SidebarProps) => {
  const location = useLocation();

  return (
    <>
      {/* 移动端遮罩 */}
      <div
        className={`lg:hidden fixed inset-0 z-40 bg-gray-600 bg-opacity-75 transition-opacity duration-300 ease-in-out ${
          sidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* 侧边栏 */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 lg:shadow-none ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-center h-16 bg-primary-500">
            <h2 className="text-xl font-bold text-white">学生管理</h2>
          </div>

          {/* 导航菜单 */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={clsx(
                    'flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200',
                    isActive
                      ? 'bg-primary-50 text-primary-600 border-r-2 border-primary-600'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  )}
                >
                  <item.icon
                    className={clsx(
                      'mr-3 h-5 w-5',
                      isActive ? 'text-primary-600' : 'text-gray-400'
                    )}
                  />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* 底部信息 */}
          <div className="px-4 py-4 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center">
              © 2024 学生管理系统
            </p>
          </div>
        </div>
      </div>
    </>
  );
};