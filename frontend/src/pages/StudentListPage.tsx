import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { StudentList } from '../components/StudentList';
import { StudentFormModal } from '../components/StudentFormModal';

export const StudentListPage = () => {
  const [createModalOpen, setCreateModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      {/* 页面标题和操作 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">学生管理</h1>
          <p className="text-sm text-gray-600 mt-1">
            管理所有学生的信息和记录
          </p>
        </div>
        <button
          onClick={() => setCreateModalOpen(true)}
          className="btn btn-primary flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>添加学生</span>
        </button>
      </div>

      {/* 学生列表 */}
      <StudentList />

      {/* 创建学生模态框 */}
      <StudentFormModal
        isOpen={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        onSuccess={() => {
          setCreateModalOpen(false);
        }}
      />
    </div>
  );
};