# 学生管理系统

一个基于 React 前端和 Next.js 后端的全栈学生管理系统。

## 功能特性

### 学生管理
- ✅ 学生列表展示
- ✅ 添加新学生
- ✅ 编辑学生信息
- ✅ 删除学生
- ✅ 学生详情查看
- ✅ 搜索和筛选功能

### 数据统计
- ✅ 学生总数统计
- ✅ 专业分布统计
- ✅ 状态分布统计
- ✅ 性别分布统计
- ✅ 平均GPA计算

### 系统功能
- ✅ 响应式设计
- ✅ 现代化UI界面
- ✅ 数据持久化存储
- ✅ RESTful API
- ✅ 表单验证

## 技术栈

### 前端
- **React 18** - 用户界面库
- **TypeScript** - 类型安全
- **Vite** - 构建工具
- **React Router** - 路由管理
- **Tailwind CSS** - 样式框架
- **Axios** - HTTP客户端
- **Lucide React** - 图标库

### 后端
- **Next.js 14** - React框架
- **TypeScript** - 类型安全
- **文件系统存储** - JSON数据持久化
- **API Routes** - 后端API路由

## 项目结构

```
student-management-system/
├── backend/                 # Next.js 后端
│   ├── src/
│   │   ├── app/            # App Router
│   │   │   ├── api/        # API路由
│   │   │   │   ├── students/     # 学生API
│   │   │   │   └── layout.tsx    # 布局
│   │   │   └── page.tsx          # 首页
│   │   ├── lib/            # 工具库
│   │   │   └── dataStore.ts      # 数据存储
│   │   └── types/          # 类型定义
│   │       └── student.ts        # 学生类型
│   ├── data/               # 数据文件
│   │   └── students.json   # 学生数据
│   └── package.json
│
├── frontend/               # React 前端
│   ├── src/
│   │   ├── components/     # 组件
│   │   │   ├── Header.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   ├── StudentList.tsx
│   │   │   ├── StudentFormModal.tsx
│   │   │   └── ...
│   │   ├── pages/          # 页面
│   │   │   ├── Home.tsx
│   │   │   ├── StudentListPage.tsx
│   │   │   └── ...
│   │   ├── hooks/          # 自定义Hooks
│   │   │   ├── useStudents.ts
│   │   │   └── useStats.ts
│   │   ├── services/       # API服务
│   │   │   └── api.ts
│   │   ├── types/          # 类型定义
│   │   │   └── student.ts
│   │   └── App.tsx
│   ├── .env                # 环境变量
│   └── package.json
│
└── README.md
```

## API 接口

### 学生管理

| 方法 | 路径 | 描述 |
|------|------|------|
| GET | `/api/students` | 获取学生列表 (支持分页和筛选) |
| POST | `/api/students` | 创建新学生 |
| GET | `/api/students/[id]` | 获取单个学生 |
| PUT | `/api/students/[id]` | 更新学生信息 |
| DELETE | `/api/students/[id]` | 删除学生 |
| GET | `/api/students/stats` | 获取统计信息 |

### 请求参数

**GET /api/students**
- `page`: 页码 (默认: 1)
- `limit`: 每页数量 (默认: 10)
- `search`: 搜索关键词 (可选)
- `major`: 专业筛选 (可选)
- `status`: 状态筛选 (可选)

### 响应格式

```json
{
  "success": true,
  "data": [...],
  "total": 100,
  "page": 1,
  "limit": 10,
  "totalPages": 10
}
```

## 快速开始

### 环境要求
- Node.js 16+ 
- npm 或 yarn

### 安装依赖

```bash
# 后端
cd backend
npm install

# 前端
cd frontend
npm install
```

### 启动开发服务器

```bash
# 启动后端 (端口: 3000)
cd backend
npm run dev

# 启动前端 (端口: 5173)
cd frontend
npm run dev
```

### 构建生产版本

```bash
# 后端
cd backend
npm run build
npm start

# 前端
cd frontend
npm run build
npm run preview
```

## 功能演示

### 1. 首页
- 显示系统概览和统计数据
- 快速访问各个功能模块

### 2. 学生列表
- 表格展示所有学生信息
- 支持搜索、筛选和分页
- 编辑、删除、查看详情操作

### 3. 添加/编辑学生
- 完整的表单验证
- 支持所有学生字段
- 友好的错误提示

### 4. 数据统计
- 可视化展示学生分布
- 专业、状态、性别统计
- GPA平均值计算

### 5. 专业管理
- 查看各专业信息
- 专业课程展示
- 学生人数统计

## 数据模型

### 学生 (Student)
```typescript
interface Student {
  id: string;              // 唯一标识
  studentId: string;       // 学号
  name: string;            // 姓名
  gender: '男' | '女';     // 性别
  age: number;             // 年龄
  major: string;           // 专业
  email: string;           // 邮箱
  phone: string;           // 电话
  address: string;         // 地址
  enrollmentDate: string;  // 入学日期
  status: '在读' | '休学' | '毕业' | '退学'; // 状态
  gpa?: number;            // GPA
  avatar?: string;         // 头像URL
}
```

## 开发说明

### 添加新功能
1. 后端：在 `backend/src/app/api` 下创建新的API路由
2. 前端：在 `frontend/src/services/api.ts` 添加API调用方法
3. 前端：创建对应的组件和页面

### 数据存储
- 使用JSON文件存储数据 (data/students.json)
- 支持数据持久化
- 自动创建数据文件

### 样式系统
- 使用Tailwind CSS
- 组件化设计
- 响应式布局

## 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

## 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 联系方式

- 项目地址: [GitHub Repository](https://github.com/yourusername/student-management-system)
- 问题反馈: [Issues](https://github.com/yourusername/student-management-system/issues)
- 邮箱: your.email@example.com

---

**注意**: 这是一个演示项目，用于学习和展示全栈开发技术。在生产环境中使用时，请考虑添加适当的认证、授权和数据安全措施。