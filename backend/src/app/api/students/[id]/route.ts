import { NextRequest, NextResponse } from 'next/server';
import { getStudentById, updateStudent, deleteStudent } from '@/lib/dataStore';
import { UpdateStudentRequest, ApiResponse } from '@/types/student';

// GET /api/students/[id] - 获取单个学生
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const student = await getStudentById(params.id);
    
    if (!student) {
      return NextResponse.json(
        {
          success: false,
          error: '学生不存在',
        } as ApiResponse,
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: student,
    } as ApiResponse);
  } catch (error) {
    console.error('获取学生失败:', error);
    return NextResponse.json(
      {
        success: false,
        error: '获取学生失败',
        message: error instanceof Error ? error.message : '未知错误',
      } as ApiResponse,
      { status: 500 }
    );
  }
}

// PUT /api/students/[id] - 更新学生
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body: UpdateStudentRequest = await request.json();
    
    // 验证邮箱格式
    if (body.email) {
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
    }

    // 验证年龄
    if (body.age !== undefined && (body.age < 16 || body.age > 100)) {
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

    const updatedStudent = await updateStudent(params.id, body);
    
    if (!updatedStudent) {
      return NextResponse.json(
        {
          success: false,
          error: '学生不存在',
        } as ApiResponse,
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: updatedStudent,
      message: '学生更新成功',
    } as ApiResponse);
  } catch (error) {
    console.error('更新学生失败:', error);
    return NextResponse.json(
      {
        success: false,
        error: '更新学生失败',
        message: error instanceof Error ? error.message : '未知错误',
      } as ApiResponse,
      { status: 500 }
    );
  }
}

// DELETE /api/students/[id] - 删除学生
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const success = await deleteStudent(params.id);
    
    if (!success) {
      return NextResponse.json(
        {
          success: false,
          error: '学生不存在',
        } as ApiResponse,
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: '学生删除成功',
    } as ApiResponse);
  } catch (error) {
    console.error('删除学生失败:', error);
    return NextResponse.json(
      {
        success: false,
        error: '删除学生失败',
        message: error instanceof Error ? error.message : '未知错误',
      } as ApiResponse,
      { status: 500 }
    );
  }
}