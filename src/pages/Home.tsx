// 首页组件 - 展示技术栈和特性
import React from 'react';
import { Card, Tag, Space, Divider } from 'antd';
import {
  CheckCircleOutlined,
  ThunderboltOutlined,
  ToolOutlined,
  SafetyOutlined
} from '@ant-design/icons';

// 导入 Less 样式
import './Home.less';

const Home: React.FC = () => {
  // 技术栈列表
  const techStack = [
    { name: 'React 19', color: 'blue' },
    { name: 'TypeScript', color: 'cyan' },
    { name: 'Webpack 5', color: 'purple' },
    { name: 'Ant Design', color: 'geekblue' },
    { name: 'Tailwind CSS', color: 'blue' },
    { name: 'Less', color: 'magenta' },
    { name: 'Sass', color: 'pink' }
  ];

  // 特性列表
  const features = [
    {
      icon: <ThunderboltOutlined className="text-3xl text-yellow-500" />,
      title: '快速开发',
      description: '使用 React + TypeScript 快速构建现代化 Web 应用'
    },
    {
      icon: <ToolOutlined className="text-3xl text-blue-500" />,
      title: '完整工具链',
      description: 'Webpack 5 配置完整，支持多种 CSS 预处理器'
    },
    {
      icon: <CheckCircleOutlined className="text-3xl text-green-500" />,
      title: '优化配置',
      description: '代码分割、懒加载、Tree Shaking 等优化开箱即用'
    },
    {
      icon: <SafetyOutlined className="text-3xl text-red-500" />,
      title: '类型安全',
      description: 'TypeScript 提供完整的类型检查和智能提示'
    }
  ];

  return (
    <div className="home-page">
      {/* Hero 区域 - 使用 Tailwind CSS */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg p-12 mb-8 text-center">
        <h1 className="text-5xl font-bold mb-4">欢迎使用 React + Webpack 项目</h1>
        <p className="text-xl mb-6">完整的现代化前端开发解决方案</p>
        <Space size="large">
          <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            快速开始
          </button>
          <button className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
            查看文档
          </button>
        </Space>
      </div>

      {/* 技术栈展示 */}
      <Card title={<span className="text-2xl font-bold">技术栈</span>} className="mb-8 shadow-lg">
        <Space size={[8, 16]} wrap>
          {techStack.map((tech) => (
            <Tag key={tech.name} color={tech.color} className="text-lg px-4 py-2">
              {tech.name}
            </Tag>
          ))}
        </Space>
      </Card>

      {/* 特性展示 - 使用 Grid 布局 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {features.map((feature, index) => (
          <Card
            key={index}
            className="hover:shadow-xl transition-shadow cursor-pointer feature-card"
            hoverable
          >
            <div className="text-center">
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          </Card>
        ))}
      </div>

      <Divider />

      {/* 项目信息 */}
      <Card className="shadow-lg">
        <h2 className="text-2xl font-bold mb-4">项目特点</h2>
        <ul className="space-y-3 text-gray-700">
          <li className="flex items-start">
            <CheckCircleOutlined className="text-green-500 mr-2 mt-1" />
            <span>完整的 Webpack 5 配置，支持开发和生产环境</span>
          </li>
          <li className="flex items-start">
            <CheckCircleOutlined className="text-green-500 mr-2 mt-1" />
            <span>支持 TypeScript、Less、Sass、Tailwind CSS</span>
          </li>
          <li className="flex items-start">
            <CheckCircleOutlined className="text-green-500 mr-2 mt-1" />
            <span>集成 Ant Design 和 Ant Design Pro 组件</span>
          </li>
          <li className="flex items-start">
            <CheckCircleOutlined className="text-green-500 mr-2 mt-1" />
            <span>代码分割和懒加载优化</span>
          </li>
          <li className="flex items-start">
            <CheckCircleOutlined className="text-green-500 mr-2 mt-1" />
            <span>热模块替换（HMR）支持</span>
          </li>
          <li className="flex items-start">
            <CheckCircleOutlined className="text-green-500 mr-2 mt-1" />
            <span>生产环境代码压缩和优化</span>
          </li>
        </ul>
      </Card>
    </div>
  );
};

export default Home;
