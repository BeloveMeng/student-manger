export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full mx-4">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            学生管理系统
          </h1>
          <p className="text-gray-600 mb-6">
            基于Next.js的后端API服务
          </p>
          <div className="space-y-3">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-semibold text-blue-800 mb-2">API端点</h3>
              <div className="text-sm text-blue-600 space-y-1">
                <p><code className="bg-blue-100 px-2 py-1 rounded">GET /api/students</code> - 获取学生列表</p>
                <p><code className="bg-blue-100 px-2 py-1 rounded">POST /api/students</code> - 创建学生</p>
                <p><code className="bg-blue-100 px-2 py-1 rounded">GET /api/students/[id]</code> - 获取单个学生</p>
                <p><code className="bg-blue-100 px-2 py-1 rounded">PUT /api/students/[id]</code> - 更新学生</p>
                <p><code className="bg-blue-100 px-2 py-1 rounded">DELETE /api/students/[id]</code> - 删除学生</p>
                <p><code className="bg-blue-100 px-2 py-1 rounded">GET /api/students/stats</code> - 获取统计信息</p>
              </div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="font-semibold text-green-800 mb-2">状态</h3>
              <p className="text-green-600">✅ API服务运行中</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}