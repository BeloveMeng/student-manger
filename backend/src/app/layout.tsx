import './globals.css';

export const metadata = {
  title: '学生管理系统 - 后端API',
  description: '基于Next.js的学生管理系统后端API',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}