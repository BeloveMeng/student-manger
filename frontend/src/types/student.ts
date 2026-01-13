export interface Student {
  id: string;
  studentId: string; // 学号
  name: string; // 姓名
  gender: '男' | '女'; // 性别
  age: number; // 年龄
  major: string; // 专业
  email: string; // 邮箱
  phone: string; // 电话
  address: string; // 地址
  enrollmentDate: string; // 入学日期
  status: '在读' | '休学' | '毕业' | '退学'; // 状态
  gpa?: number; // GPA
  avatar?: string; // 头像URL
}

export interface CreateStudentRequest {
  studentId: string;
  name: string;
  gender: '男' | '女';
  age: number;
  major: string;
  email: string;
  phone: string;
  address: string;
  enrollmentDate: string;
  status: '在读' | '休学' | '毕业' | '退学';
  gpa?: number;
  avatar?: string;
}

export interface UpdateStudentRequest {
  studentId?: string;
  name?: string;
  gender?: '男' | '女';
  age?: number;
  major?: string;
  email?: string;
  phone?: string;
  address?: string;
  enrollmentDate?: string;
  status?: '在读' | '休学' | '毕业' | '退学';
  gpa?: number;
  avatar?: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginationParams {
  page: number;
  limit: number;
  search?: string;
  major?: string;
  status?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface StatsData {
  totalStudents: number;
  majorStats: Record<string, number>;
  statusStats: Record<string, number>;
  genderStats: Record<string, number>;
  averageGPA: number;
  majors: string[];
  statuses: string[];
}