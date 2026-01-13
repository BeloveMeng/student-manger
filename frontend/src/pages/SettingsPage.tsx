import { Settings, User, Bell, Shield, Database } from 'lucide-react';

export const SettingsPage = () => {
  const settings = [
    {
      title: '个人设置',
      description: '管理您的个人信息和偏好',
      icon: User,
      color: 'bg-blue-500',
      items: [
        { label: '修改密码', action: () => console.log('修改密码') },
        { label: '编辑资料', action: () => console.log('编辑资料') },
        { label: '头像设置', action: () => console.log('头像设置') },
      ],
    },
    {
      title: '通知设置',
      description: '配置系统通知和提醒',
      icon: Bell,
      color: 'bg-green-500',
      items: [
        { label: '邮件通知', action: () => console.log('邮件通知') },
        { label: '系统提醒', action: () => console.log('系统提醒') },
        { label: '推送设置', action: () => console.log('推送设置') },
      ],
    },
    {
      title: '安全设置',
      description: '管理账户安全和权限',
      icon: Shield,
      color: 'bg-red-500',
      items: [
        { label: '登录历史', action: () => console.log('登录历史') },
        { label: '双重认证', action: () => console.log('双重认证') },
        { label: '权限管理', action: () => console.log('权限管理') },
      ],
    },
    {
      title: '数据管理',
      description: '备份和导出系统数据',
      icon: Database,
      color: 'bg-purple-500',
      items: [
        { label: '数据备份', action: () => console.log('数据备份') },
        { label: '数据导出', action: () => console.log('数据导出') },
        { label: '导入数据', action: () => console.log('导入数据') },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">系统设置</h1>
        <p className="text-sm text-gray-600 mt-1">
          配置系统参数和个人偏好
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {settings.map((setting, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center mb-4">
              <div className={`${setting.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                <setting.icon className="h-6 w-6 text-white" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  {setting.title}
                </h3>
                <p className="text-sm text-gray-600">{setting.description}</p>
              </div>
            </div>

            <div className="space-y-2">
              {setting.items.map((item, idx) => (
                <button
                  key={idx}
                  onClick={item.action}
                  className="w-full text-left px-4 py-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors duration-200"
                >
                  <span className="text-sm font-medium text-gray-700">
                    {item.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* 系统信息 */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">系统信息</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-2">版本信息</h4>
            <dl className="space-y-1">
              <div className="flex justify-between text-sm">
                <dt className="text-gray-600">系统版本</dt>
                <dd className="text-gray-900">v1.0.0</dd>
              </div>
              <div className="flex justify-between text-sm">
                <dt className="text-gray-600">前端框架</dt>
                <dd className="text-gray-900">React 18.2.0</dd>
              </div>
              <div className="flex justify-between text-sm">
                <dt className="text-gray-600">后端框架</dt>
                <dd className="text-gray-900">Next.js 14.0.4</dd>
              </div>
            </dl>
          </div>
          
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-2">技术支持</h4>
            <dl className="space-y-1">
              <div className="flex justify-between text-sm">
                <dt className="text-gray-600">开发者</dt>
                <dd className="text-gray-900">学生管理系统团队</dd>
              </div>
              <div className="flex justify-between text-sm">
                <dt className="text-gray-600">更新时间</dt>
                <dd className="text-gray-900">2024-01-11</dd>
              </div>
              <div className="flex justify-between text-sm">
                <dt className="text-gray-600">许可证</dt>
                <dd className="text-gray-900">MIT License</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
};