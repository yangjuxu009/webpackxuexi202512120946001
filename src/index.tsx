// React 应用入口文件
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// 导入全局样式
import './styles/index.css';

// 获取根元素
const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);

// 渲染 React 应用
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
