import axios from 'axios';
import { 
  Student, 
  CreateStudentRequest, 
  UpdateStudentRequest, 
  ApiResponse, 
  PaginatedResponse,
  StatsData 
} from '../types/student';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 请求拦截器
api.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器
api.interceptors.response.use(
  (response) => {
    console.log(`API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export class StudentService {
  // 获取学生列表
  static async getStudents(
    page: number = 1,
    limit: number = 10,
    search?: string,
    major?: string,
    status?: string
  ): Promise<PaginatedResponse<Student>> {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
      ...(search && { search }),
      ...(major && { major }),
      ...(status && { status }),
    });

    const response = await api.get<ApiResponse>(`/api/students?${params}`);
    return response.data as PaginatedResponse<Student>;
  }

  // 获取单个学生
  static async getStudentById(id: string): Promise<Student> {
    const response = await api.get<ApiResponse>(`/api/students/${id}`);
    return response.data.data as Student;
  }

  // 创建学生
  static async createStudent(data: CreateStudentRequest): Promise<Student> {
    const response = await api.post<ApiResponse>('/api/students', data);
    return response.data.data as Student;
  }

  // 更新学生
  static async updateStudent(id: string, data: UpdateStudentRequest): Promise<Student> {
    const response = await api.put<ApiResponse>(`/api/students/${id}`, data);
    return response.data.data as Student;
  }

  // 删除学生
  static async deleteStudent(id: string): Promise<void> {
    await api.delete<ApiResponse>(`/api/students/${id}`);
  }

  // 获取统计信息
  static async getStats(): Promise<StatsData> {
    const response = await api.get<ApiResponse>('/api/students/stats');
    return response.data.data as StatsData;
  }
}

export default api;