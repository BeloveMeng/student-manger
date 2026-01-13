import fs from 'fs/promises';
import path from 'path';
import { Student } from '@/types/student';

const DATA_DIR = path.join(process.cwd(), 'data');
const STUDENTS_FILE = path.join(DATA_DIR, 'students.json');

// 确保数据目录和文件存在
async function ensureDataFile() {
  try {
    await fs.access(DATA_DIR);
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true });
  }

  try {
    await fs.access(STUDENTS_FILE);
  } catch {
    await fs.writeFile(STUDENTS_FILE, JSON.stringify([], null, 2));
  }
}

// 读取所有学生
export async function getAllStudents(): Promise<Student[]> {
  await ensureDataFile();
  const data = await fs.readFile(STUDENTS_FILE, 'utf-8');
  return JSON.parse(data);
}

// 保存所有学生
export async function saveAllStudents(students: Student[]): Promise<void> {
  await ensureDataFile();
  await fs.writeFile(STUDENTS_FILE, JSON.stringify(students, null, 2));
}

// 根据ID获取学生
export async function getStudentById(id: string): Promise<Student | null> {
  const students = await getAllStudents();
  return students.find(student => student.id === id) || null;
}

// 根据学号获取学生
export async function getStudentByStudentId(studentId: string): Promise<Student | null> {
  const students = await getAllStudents();
  return students.find(student => student.studentId === studentId) || null;
}

// 添加学生
export async function addStudent(student: Omit<Student, 'id'>): Promise<Student> {
  const students = await getAllStudents();
  const newStudent = {
    ...student,
    id: generateId(),
  };
  students.push(newStudent);
  await saveAllStudents(students);
  return newStudent;
}

// 更新学生
export async function updateStudent(id: string, updates: Partial<Student>): Promise<Student | null> {
  const students = await getAllStudents();
  const index = students.findIndex(student => student.id === id);
  
  if (index === -1) {
    return null;
  }
  
  students[index] = { ...students[index], ...updates };
  await saveAllStudents(students);
  return students[index];
}

// 删除学生
export async function deleteStudent(id: string): Promise<boolean> {
  const students = await getAllStudents();
  const filteredStudents = students.filter(student => student.id !== id);
  
  if (filteredStudents.length === students.length) {
    return false;
  }
  
  await saveAllStudents(filteredStudents);
  return true;
}

// 生成唯一ID
function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
}

// 筛选学生
export async function filterStudents(
  search?: string,
  major?: string,
  status?: string,
  page: number = 1,
  limit: number = 10
) {
  let students = await getAllStudents();
  
  // 应用筛选条件
  if (search) {
    const searchLower = search.toLowerCase();
    students = students.filter(student => 
      student.name.toLowerCase().includes(searchLower) ||
      student.studentId.toLowerCase().includes(searchLower) ||
      student.email.toLowerCase().includes(searchLower)
    );
  }
  
  if (major) {
    students = students.filter(student => student.major === major);
  }
  
  if (status) {
    students = students.filter(student => student.status === status);
  }
  
  // 计算分页
  const total = students.length;
  const totalPages = Math.ceil(total / limit);
  const startIndex = (page - 1) * limit;
  const paginatedStudents = students.slice(startIndex, startIndex + limit);
  
  return {
    students: paginatedStudents,
    total,
    page,
    limit,
    totalPages,
  };
}