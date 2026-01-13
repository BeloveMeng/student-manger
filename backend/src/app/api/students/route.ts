import { NextRequest, NextResponse } from 'next/server';
import { getAllStudents, addStudent, filterStudents } from '@/lib/dataStore';
import { CreateStudentRequest, ApiResponse } from '@/types/student';

// GET /api/students - 获取学生列表
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || undefined;
    const major = searchParams.get('major') || undefined;
    const status = searchParams.get('status') || undefined;
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');

    if (search || major || status || page > 1) {
      // 使用筛选和分页
      const result = await filterStudents(search, major, status, page, limit);
      return NextResponse.json({
        success: true,
        data: result.students,
        total: result.total,
        page: result.page,
        limit: result.limit,
        totalPages: result.totalPages,
      });
    } else {
      // 获取所有学生
      const students = await getAllStudents();
      return NextResponse.json({
        success: true,
        data: students,
        total: students.length,
        page: 1,
        limit: students.length,
        totalPages: 1,
      });
    }
  } catch (error) {
    console.error('获取学生列表失败:', error);
    return NextResponse.json(
      {
        success: false,
        error: '获取学生列表失败',
        message: error instanceof Error ? error.message : '未知错误',
      } as ApiResponse,
      { status: 500 }
    );
  }
}

// POST /api/students - 创建新学生
export async function POST(request: NextRequest) {
  try {
    const body: CreateStudentRequest = await request.json();
    
    // 验证必填字段
    const requiredFields: (keyof CreateStudentRequest)[] = [
      'studentId', 'name', 'gender', 'age', 'major', 
      'email', 'phone', 'address', 'enrollmentDate', 'status'
    ];
    
    const missingFields = requiredFields.filter(field => !body[field]);
    if (missingFields.length > 0) {
      return NextResponse.json(
        {
          success: false,
          error: '缺少必填字段',
          message: `缺少字段: ${missingFields.join(', ')}`,
        } as ApiResponse,
        { status: 400 }
      );
    }

    // 验证邮箱格式
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        {
          success: false,
          error: '无效的邮箱格式',
        } as ApiResponse,
        { status: 400 }
      );
    }

    // 验证年龄
    if (body.age < 16 || body.age > 100) {
      return NextResponse.json(
        {
          success: false,
          error: '年龄必须在16-100之间',
        } as ApiResponse,
        { status: 400 }
      );
    }

    // 验证GPA
    if (body.gpa !== undefined && (body.gpa < 0 || body.gpa > 4)) {
      return NextResponse.json(
        {
          success: false,
          error: 'GPA必须在0-4之间',
        } as ApiResponse,
        { status: 400 }
      );
    }

    const newStudent = await addStudent({
      ...body,
      gpa: body.gpa || 0,
    });

    return NextResponse.json({
      success: true,
      data: newStudent,
      message: '学生创建成功',
    } as ApiResponse);
  } catch (error) {
    console.error('创建学生失败:', error);
    return NextResponse.json(
      {
        success: false,
        error: '创建学生失败',
        message: error instanceof Error ? error.message : '未知错误',
      } as ApiResponse,
      { status: 500 }
    );
  }
}