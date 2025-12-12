// 主应用组件
import React, { useState, lazy, Suspense } from 'react';
import { ConfigProvider, Spin } from 'antd';
import zhCN from 'antd/locale/zh_CN';

// 懒加载页面组件（按需加载，大幅减少初始打包体积）
// 只有在切换到对应页面时才会加载该页面的代码
const Home = lazy(() => import('./pages/Home'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const RichEditorcopy = lazy(() => import('./pages/richEditor/RichEditorcopy'));

// 导入 Ant Design 样式
import 'antd/dist/reset.css';

// 页面类型定义
type PageType = 'home' | 'dashboard' | 'editor';

const App: React.FC = () => {
  // 当前页面状态
  const [currentPage, setCurrentPage] = useState<PageType>('home');

  // 加载中组件
  const LoadingFallback = () => (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '400px'
      }}
    >
      <Spin size="large" tip="加载中..." />
    </div>
  );

  // 渲染当前页面
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />;
      case 'dashboard':
        return <Dashboard />;
      case 'editor':
        return <RichEditorcopy />;
      default:
        return <Home />;
    }
  };

  return (
    // Ant Design 配置提供者（设置中文语言）
    <ConfigProvider locale={zhCN}>
      <div className="app-container">
        {/* 导航栏 */}
        <nav className="bg-white shadow-md mb-6">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between h-16">
              <h1 className="text-2xl font-bold text-blue-500">React + Webpack 示例项目</h1>
              <div className="flex gap-4">
                <button
                  className={`px-4 py-2 rounded transition-colors ${
                    currentPage === 'home'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-200 hover:bg-gray-300'
                  }`}
                  onClick={() => setCurrentPage('home')}
                >
                  首页
                </button>
                <button
                  className={`px-4 py-2 rounded transition-colors ${
                    currentPage === 'dashboard'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-200 hover:bg-gray-300'
                  }`}
                  onClick={() => setCurrentPage('dashboard')}
                >
                  仪表盘
                </button>
                <button
                  className={`px-4 py-2 rounded transition-colors ${
                    currentPage === 'editor'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-200 hover:bg-gray-300'
                  }`}
                  onClick={() => setCurrentPage('editor')}
                >
                  富文本编辑器
                </button>
              </div>
            </div>
          </div>
        </nav>

        {/* 页面内容 */}
        <main className="container mx-auto px-4">
          {/* Suspense 包裹懒加载组件，提供加载中的 UI */}
          <Suspense fallback={<LoadingFallback />}>{renderPage()}</Suspense>
        </main>
      </div>
    </ConfigProvider>
  );
};

export default App;
