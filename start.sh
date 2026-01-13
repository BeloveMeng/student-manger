#!/bin/bash

echo "🚀 启动学生管理系统..."
echo "========================================"

# 检查是否安装了Node.js
if ! command -v node &> /dev/null; then
    echo "❌ 错误: 未安装 Node.js"
    echo "请先安装 Node.js 16+ 版本"
    exit 1
fi

echo "✅ Node.js 版本: $(node --version)"

# 安装依赖
echo ""
echo "📦 正在安装依赖..."
echo "========================================"

if [ ! -d "backend/node_modules" ]; then
    echo "安装后端依赖..."
    cd backend
    npm install --no-audit --no-fund
    cd ..
else
    echo "✅ 后端依赖已安装"
fi

if [ ! -d "frontend/node_modules" ]; then
    echo "安装前端依赖..."
    cd frontend
    npm install --no-audit --no-fund
    cd ..
else
    echo "✅ 前端依赖已安装"
fi

# 启动应用
echo ""
echo "🚀 启动应用..."
echo "========================================"
echo "后端将在 http://localhost:3000 启动"
echo "前端将在 http://localhost:5173 启动"
echo ""
echo "按 Ctrl+C 停止所有服务"
echo "========================================"

# 使用后台进程启动
(
    cd backend
    echo "启动后端服务..."
    npm run dev &
    BACKEND_PID=$!
    echo "后端PID: $BACKEND_PID"
    cd ..
)

sleep 5

(
    cd frontend
    echo "启动前端服务..."
    npm run dev &
    FRONTEND_PID=$!
    echo "前端PID: $FRONTEND_PID"
    cd ..
)

# 等待用户输入停止
echo ""
echo "✅ 应用已启动！"
echo "🔗 访问地址: http://localhost:5173"
echo ""
echo "按 Enter 键停止所有服务..."
read

echo "正在停止服务..."
pkill -f "next dev"
pkill -f "vite"

echo "✅ 已停止所有服务"