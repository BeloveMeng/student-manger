import { NextRequest, NextResponse } from 'next/server';
import { getAllStudents } from '@/lib/dataStore';
import { ApiResponse } from '@/types/student';

// GET /api/students/stats - 获取统计信息
export async function GET(request: NextRequest) {
  try {
    const students = await getAllStudents();
    
    // 统计各专业的学生数量
    const majorStats = students.reduce((acc, student) => {
      acc[student.major] = (acc[student.major] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    // 统计各状态的学生数量
    const statusStats = students.reduce((acc, student) => {
      acc[student.status] = (acc[student.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    // 统计性别
    const genderStats = students.reduce((acc, student) => {
      acc[student.gender] = (acc[student.gender] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    // 计算平均GPA
    const validGPAStudents = students.filter(s => s.gpa && s.gpa > 0);
    const averageGPA = validGPAStudents.length > 0 
      ? validGPAStudents.reduce((sum, s) => sum + (s.gpa || 0), 0) / validGPAStudents.length
      : 0;

    return NextResponse.json({
      success: true,
      data: {
        totalStudents: students.length,
        majorStats,
        statusStats,
        genderStats,
        averageGPA: Math.round(averageGPA * 100) / 100,
        majors: Object.keys(majorStats),
        statuses: Object.keys(statusStats),
      },
    } as ApiResponse);
  } catch (error) {
    console.error('获取统计信息失败:', error);
    return NextResponse.json(
      {
        success: false,
        error: '获取统计信息失败',
        message: error instanceof Error ? error.message : '未知错误',
      } as ApiResponse,
      { status: 500 }
    );
  }
}