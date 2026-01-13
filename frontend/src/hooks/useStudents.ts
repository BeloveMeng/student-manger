import { useState, useEffect, useCallback } from 'react';
import { Student, CreateStudentRequest, UpdateStudentRequest, PaginationParams } from '../types/student';
import { StudentService } from '../services/api';

interface UseStudentsReturn {
  students: Student[];
  loading: boolean;
  error: string | null;
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
  fetchStudents: (params?: Partial<PaginationParams>) => Promise<void>;
  createStudent: (data: CreateStudentRequest) => Promise<void>;
  updateStudent: (id: string, data: UpdateStudentRequest) => Promise<void>;
  deleteStudent: (id: string) => Promise<void>;
}

export const useStudents = (initialParams: Partial<PaginationParams> = {}): UseStudentsReturn => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 1,
  });

  const fetchStudents = useCallback(async (params?: Partial<PaginationParams>) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await StudentService.getStudents(
        params?.page || pagination.page,
        params?.limit || pagination.limit,
        params?.search,
        params?.major,
        params?.status
      );
      
      setStudents(response.data);
      setPagination({
        total: response.total,
        page: response.page,
        limit: response.limit,
        totalPages: response.totalPages,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : '获取学生列表失败');
    } finally {
      setLoading(false);
    }
  }, [pagination.page, pagination.limit]);

  const createStudent = useCallback(async (data: CreateStudentRequest) => {
    setLoading(true);
    setError(null);
    
    try {
      await StudentService.createStudent(data);
      await fetchStudents();
    } catch (err) {
      setError(err instanceof Error ? err.message : '创建学生失败');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchStudents]);

  const updateStudent = useCallback(async (id: string, data: UpdateStudentRequest) => {
    setLoading(true);
    setError(null);
    
    try {
      await StudentService.updateStudent(id, data);
      await fetchStudents();
    } catch (err) {
      setError(err instanceof Error ? err.message : '更新学生失败');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchStudents]);

  const deleteStudent = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    
    try {
      await StudentService.deleteStudent(id);
      await fetchStudents();
    } catch (err) {
      setError(err instanceof Error ? err.message : '删除学生失败');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchStudents]);

  useEffect(() => {
    fetchStudents(initialParams);
  }, []);

  return {
    students,
    loading,
    error,
    pagination,
    fetchStudents,
    createStudent,
    updateStudent,
    deleteStudent,
  };
};