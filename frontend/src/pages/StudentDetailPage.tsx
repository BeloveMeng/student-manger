import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Edit2, Trash2, Mail, Phone, MapPin, Calendar } from 'lucide-react';
import { Student } from '../types/student';
import { StudentService } from '../services/api';
import { StudentFormModal } from '../components/StudentFormModal';
import { ConfirmModal } from '../components/ConfirmModal';

export const StudentDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  useEffect(() => {
    if (id) {
      fetchStudent();
    }
  }, [id]);

  const fetchStudent = async () => {
    try {
      setLoading(true);
      const data = await StudentService.getStudentById(id!);
      setStudent(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : '获取学生信息失败');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async () => {
    await fetchStudent();
    setEditModalOpen(false);
  };

  const handleDelete = async () => {
    try {
      await StudentService.deleteStudent(id!);
      navigate('/students');
    } catch (err) {
      console.error('删除学生失败:', err);
    }
    setDeleteModalOpen(false);
  };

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

  if (!student) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">学生不存在</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* 页面标题和操作 */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/students')}
            className="btn btn-secondary flex items-center space-x-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>返回</span>
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{student.name}</h1>
            <p className="text-sm text-gray-600 mt-1">学号: {student.studentId}</p>
          </div>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={() => setEditModalOpen(true)}
            className="btn btn-secondary flex items-center space-x-2"
          >
            <Edit2 className="h-4 w-4" />
            <span>编辑</span>
          </button>
          <button
            onClick={() => setDeleteModalOpen(true)}
            className="btn btn-danger flex items-center space-x-2"
          >
            <Trash2 className="h-4 w-4" />
            <span>删除</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 学生信息卡片 */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="text-center mb-6">
              <img
                src={student.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${student.studentId}`}
                alt={student.name}
                className="w-24 h-24 rounded-full mx-auto mb-4"
              />
              <h2 className="text-xl font-semibold text-gray-900">{student.name}</h2>
              <p className="text-sm text-gray-600">{student.major}</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">邮箱</p>
                  <p className="text-sm font-medium text-gray-900">{student.email}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">电话</p>
                  <p className="text-sm font-medium text-gray-900">{student.phone}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">地址</p>
                  <p className="text-sm font-medium text-gray-900">{student.address}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Calendar className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">入学日期</p>
                  <p className="text-sm font-medium text-gray-900">{student.enrollmentDate}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 详细信息 */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">详细信息</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  学号
                </label>
                <p className="text-sm text-gray-900">{student.studentId}</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  性别
                </label>
                <p className="text-sm text-gray-900">{student.gender}</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  年龄
                </label>
                <p className="text-sm text-gray-900">{student.age} 岁</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  专业
                </label>
                <p className="text-sm text-gray-900">{student.major}</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  状态
                </label>
                <span
                  className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    student.status === '在读'
                      ? 'bg-green-100 text-green-800'
                      : student.status === '休学'
                      ? 'bg-yellow-100 text-yellow-800'
                      : student.status === '毕业'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {student.status}
                </span>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  GPA
                </label>
                <p className="text-sm text-gray-900">
                  {student.gpa ? student.gpa.toFixed(2) : '-'}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200">
              <h4 className="text-sm font-medium text-gray-700 mb-3">操作记录</h4>
              <div className="text-sm text-gray-600 space-y-1">
                <p>• 学生于 {student.enrollmentDate} 入学</p>
                <p>• 当前状态: {student.status}</p>
                <p>• 最后更新: {new Date().toLocaleDateString()}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 编辑模态框 */}
      {editModalOpen && (
        <StudentFormModal
          isOpen={editModalOpen}
          onClose={() => setEditModalOpen(false)}
          student={student}
          onSuccess={handleUpdate}
        />
      )}

      {/* 删除确认模态框 */}
      <ConfirmModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={handleDelete}
        title="确认删除"
        message={`确定要删除学生 "${student.name}" 吗？此操作不可恢复。`}
        type="danger"
      />
    </div>
  );
};