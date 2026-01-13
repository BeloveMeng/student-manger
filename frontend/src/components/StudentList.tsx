import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Edit2, Trash2, Eye, Search, Filter } from 'lucide-react';
import { Student } from '../types/student';
import { useStudents } from '../hooks/useStudents';
import { StudentFormModal } from './StudentFormModal';
import { ConfirmModal } from './ConfirmModal';

interface StudentListProps {
  students?: Student[];
}

export const StudentList = ({ students: propStudents }: StudentListProps) => {
  const {
    students: hookStudents,
    loading,
    error,
    pagination,
    fetchStudents,
    deleteStudent,
  } = useStudents();

  const students = propStudents || hookStudents;
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMajor, setSelectedMajor] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [studentToDelete, setStudentToDelete] = useState<string | null>(null);

  const handleSearch = () => {
    fetchStudents({
      page: 1,
      search: searchTerm || undefined,
      major: selectedMajor || undefined,
      status: selectedStatus || undefined,
    });
  };

  const handleEdit = (student: Student) => {
    setSelectedStudent(student);
    setEditModalOpen(true);
  };

  const handleDelete = (id: string) => {
    setStudentToDelete(id);
    setDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (studentToDelete) {
      await deleteStudent(studentToDelete);
      setStudentToDelete(null);
      setDeleteModalOpen(false);
    }
  };

  const handlePageChange = (page: number) => {
    fetchStudents({
      page,
      search: searchTerm || undefined,
      major: selectedMajor || undefined,
      status: selectedStatus || undefined,
    });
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

  return (
    <div className="space-y-6">
      {/* 搜索和筛选 */}
      <div className="bg-white p-4 rounded-lg shadow-sm border">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              搜索
            </label>
            <input
              type="text"
              placeholder="姓名、学号或邮箱"
              className="input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              专业
            </label>
            <select
              className="input"
              value={selectedMajor}
              onChange={(e) => setSelectedMajor(e.target.value)}
            >
              <option value="">全部专业</option>
              <option value="计算机科学与技术">计算机科学与技术</option>
              <option value="软件工程">软件工程</option>
              <option value="电子信息工程">电子信息工程</option>
              <option value="数据科学与大数据技术">数据科学与大数据技术</option>
              <option value="人工智能">人工智能</option>
              <option value="网络工程">网络工程</option>
              <option value="信息安全">信息安全</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              状态
            </label>
            <select
              className="input"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
            >
              <option value="">全部状态</option>
              <option value="在读">在读</option>
              <option value="休学">休学</option>
              <option value="毕业">毕业</option>
              <option value="退学">退学</option>
            </select>
          </div>
          <div className="flex items-end">
            <button
              onClick={handleSearch}
              className="btn btn-primary flex items-center space-x-2"
            >
              <Search className="h-4 w-4" />
              <span>搜索</span>
            </button>
          </div>
        </div>
      </div>

      {/* 学生列表 */}
      <div className="bg-white shadow-sm border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="table">
            <thead className="table-header bg-gray-50">
              <tr>
                <th className="table-head">头像</th>
                <th className="table-head">学号</th>
                <th className="table-head">姓名</th>
                <th className="table-head">性别</th>
                <th className="table-head">年龄</th>
                <th className="table-head">专业</th>
                <th className="table-head">邮箱</th>
                <th className="table-head">状态</th>
                <th className="table-head">GPA</th>
                <th className="table-head">操作</th>
              </tr>
            </thead>
            <tbody className="table-body">
              {students.map((student) => (
                <tr key={student.id} className="table-row">
                  <td className="table-cell">
                    <img
                      src={student.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${student.studentId}`}
                      alt={student.name}
                      className="w-10 h-10 rounded-full"
                    />
                  </td>
                  <td className="table-cell font-medium">{student.studentId}</td>
                  <td className="table-cell">{student.name}</td>
                  <td className="table-cell">{student.gender}</td>
                  <td className="table-cell">{student.age}</td>
                  <td className="table-cell">{student.major}</td>
                  <td className="table-cell">{student.email}</td>
                  <td className="table-cell">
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
                  </td>
                  <td className="table-cell">
                    {student.gpa ? student.gpa.toFixed(2) : '-'}
                  </td>
                  <td className="table-cell">
                    <div className="flex items-center space-x-2">
                      <Link
                        to={`/students/${student.id}`}
                        className="text-primary-600 hover:text-primary-800 p-1"
                      >
                        <Eye className="h-4 w-4" />
                      </Link>
                      <button
                        onClick={() => handleEdit(student)}
                        className="text-blue-600 hover:text-blue-800 p-1"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(student.id)}
                        className="text-red-600 hover:text-red-800 p-1"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 分页 */}
      {pagination.totalPages > 1 && (
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-700">
            共 {pagination.total} 条记录，第 {pagination.page} / {pagination.totalPages} 页
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => handlePageChange(pagination.page - 1)}
              disabled={pagination.page === 1}
              className="btn btn-secondary disabled:opacity-50"
            >
              上一页
            </button>
            {Array.from({ length: pagination.totalPages }, (_, i) => i + 1)
              .filter(page => {
                const current = pagination.page;
                return page === 1 || 
                       page === pagination.totalPages || 
                       (page >= current - 1 && page <= current + 1);
              })
              .map((page) => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`btn ${
                    page === pagination.page ? 'btn-primary' : 'btn-secondary'
                  }`}
                >
                  {page}
                </button>
              ))}
            <button
              onClick={() => handlePageChange(pagination.page + 1)}
              disabled={pagination.page === pagination.totalPages}
              className="btn btn-secondary disabled:opacity-50"
            >
              下一页
            </button>
          </div>
        </div>
      )}

      {/* 编辑模态框 */}
      {editModalOpen && selectedStudent && (
        <StudentFormModal
          isOpen={editModalOpen}
          onClose={() => {
            setEditModalOpen(false);
            setSelectedStudent(null);
          }}
          student={selectedStudent}
          onSuccess={() => {
            setEditModalOpen(false);
            setSelectedStudent(null);
            fetchStudents();
          }}
        />
      )}

      {/* 删除确认模态框 */}
      <ConfirmModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={confirmDelete}
        title="确认删除"
        message="确定要删除这个学生吗？此操作不可恢复。"
      />
    </div>
  );
};