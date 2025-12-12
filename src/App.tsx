// 主应用组件
import React, { useState } from 'react';
import { ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';

// 导入页面组件
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
// import RichEditor from './pages/richEditor/RichEditor';
import RichEditorcopy from './pages/richEditor/RichEditorcopy';

// 导入 Ant Design 样式
import 'antd/dist/reset.css';

// 页面类型定义
type PageType = 'home' | 'dashboard' | 'editor';

const App: React.FC = () => {
  // 当前页面状态
  const [currentPage, setCurrentPage] = useState<PageType>('home');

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
        <main className="container mx-auto px-4">{renderPage()}</main>
      </div>
    </ConfigProvider>
  );
};

export default App;
