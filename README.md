# React + TypeScript + Webpack 5 完整项目

这是一个基于 React、TypeScript 和 Webpack 5 的完整前端项目配置，集成了多种现代化前端开发工具和库。

## 技术栈

### 核心框架

- **React 19** - 最新的 React 框架
- **TypeScript 5.9** - 类型安全的 JavaScript 超集
- **Webpack 5** - 强大的模块打包工具

### UI 框架与样式

- **Ant Design 6** - 企业级 UI 组件库
- **Ant Design Pro Components** - 高级业务组件
- **Tailwind CSS 4** - 实用优先的 CSS 框架
- **Less** - CSS 预处理器（Ant Design 使用）
- **Sass** - 强大的 CSS 预处理器

### 其他工具

- **React Quill** - 富文本编辑器
- **Babel** - JavaScript 编译器
- **PostCSS** - CSS 后处理工具

### 代码质量工具

- **ESLint 9** - 代码检查（Flat Config）
- **Prettier 3** - 代码格式化
- **Husky 9** - Git Hooks 管理
- **lint-staged** - 暂存文件检查

## 项目特性

### ✅ 完整的 Webpack 配置

- 开发环境和生产环境配置
- 热模块替换（HMR）
- 代码分割和懒加载
- Source Map 支持
- 开发服务器配置

### ✅ 多样式预处理器支持

- CSS（原生支持）
- Less（Ant Design 主题定制）
- Sass/SCSS（高级功能）
- Tailwind CSS（实用类）

### ✅ 代码优化

- JavaScript 代码压缩（Terser）
- CSS 代码压缩（CssMinimizerPlugin）
- Tree Shaking
- 代码分割（SplitChunks）
- 图片和字体资源优化

### ✅ TypeScript 支持

- 完整的类型检查
- 路径别名配置
- JSX 支持

### ✅ 代码质量保障

- ESLint 实时检查和自动修复
- Prettier 自动格式化
- Git 提交前自动校验
- TypeScript 类型检查
- VSCode 保存时自动格式化

## 项目结构

\`\`\`
webpackxuexi202512120946001/
├── public/ # 公共资源目录
│ └── index.html # HTML 模板
├── src/ # 源代码目录
│ ├── components/ # React 组件（预留）
│ ├── pages/ # 页面组件
│ │ ├── Home.tsx # 首页
│ │ ├── Home.less # 首页样式
│ │ ├── Dashboard.tsx # 仪表盘页面
│ │ ├── Dashboard.scss # 仪表盘样式
│ │ └── RichEditor.tsx # 富文本编辑器页面
│ ├── styles/ # 全局样式
│ │ ├── index.css # Tailwind CSS 入口
│ │ ├── variables.less # Less 变量
│ │ └── variables.scss # Sass 变量
│ ├── utils/ # 工具函数（预留）
│ ├── App.tsx # 根组件
│ └── index.tsx # 入口文件
├── .babelrc # Babel 配置
├── .gitignore # Git 忽略文件
├── package.json # 项目配置
├── postcss.config.js # PostCSS 配置
├── tailwind.config.js # Tailwind CSS 配置
├── tsconfig.json # TypeScript 配置
└── webpack.config.js # Webpack 配置
\`\`\`

## 快速开始

### 安装依赖

\`\`\`bash
pnpm install
\`\`\`

### 开发模式

启动开发服务器并自动打开浏览器：

\`\`\`bash
pnpm start
\`\`\`

或者不自动打开浏览器：

\`\`\`bash
pnpm run dev
\`\`\`

访问 http://localhost:3000 查看应用

### 生产构建

构建生产版本：

\`\`\`bash
pnpm run build
\`\`\`

构建开发版本（不压缩）：

\`\`\`bash
pnpm run build:dev
\`\`\`

### 清理构建产物

\`\`\`bash
pnpm run clean
\`\`\`

### 代码质量检查

\`\`\`bash

# ESLint 检查

pnpm run lint

# 自动修复 ESLint 问题

pnpm run lint:fix

# Prettier 格式化

pnpm run format

# 检查代码格式

pnpm run format:check

# TypeScript 类型检查

pnpm run type-check
\`\`\`

> 💡 详细的代码质量配置说明请查看 [LINTING.md](./LINTING.md)

## 示例页面

### 1. 首页（Home）

- 展示项目技术栈
- 使用 Tailwind CSS 和 Less
- 卡片布局和响应式设计

### 2. 仪表盘（Dashboard）

- 使用 Ant Design Pro Components
- 统计卡片和数据表格
- Sass 样式示例

### 3. 富文本编辑器（Rich Editor）

- 基于 React Quill 的富文本编辑器
- 支持富文本格式、图片、视频
- 预览模式切换

## 配置说明

### Webpack 配置亮点

- **模块解析**：支持路径别名（@、@components、@pages 等）
- **代码分割**：React、Ant Design、其他第三方库分别打包
- **缓存优化**：使用 contenthash 实现长期缓存
- **开发体验**：HMR、Source Map、实时编译
- **生产优化**：代码压缩、CSS 提取、资源优化

### TypeScript 配置

- 严格模式启用
- JSX 支持（React 17+ 新转换）
- 路径别名映射
- 装饰器支持

### Tailwind CSS 配置

- 自定义颜色主题
- 自定义间距和断点
- 暗色模式支持（class 策略）

## 性能优化

### 构建优化

- 代码分割（React、Ant Design、其他库独立打包）
- Tree Shaking（移除未使用代码）
- 代码压缩（JS 和 CSS）
- 图片优化（小于 8KB 转 base64）

### 运行时优化

- 懒加载
- 缓存策略（contenthash）
- Gzip 压缩（开发服务器）

## 浏览器支持

支持所有现代浏览器：

- Chrome（最新版本）
- Firefox（最新版本）
- Safari（最新版本）
- Edge（最新版本）

## 常见问题

### 1. 为什么使用 pnpm？

pnpm 比 npm 和 yarn 更快，占用磁盘空间更少。

### 2. 如何自定义 Ant Design 主题？

修改 \`webpack.config.js\` 中的 Less loader 配置中的 \`modifyVars\`。

### 3. 如何添加新的页面？

1. 在 \`src/pages/\` 目录创建新的 TSX 文件
2. 在 \`App.tsx\` 中导入并添加路由逻辑

## 待办事项

- [ ] 添加 React Router 支持
- [ ] 添加状态管理（Redux/Zustand）
- [ ] 添加单元测试（Jest + React Testing Library）
- [ ] 添加 E2E 测试（Playwright）
- [ ] 添加 ESLint 和 Prettier
- [ ] 添加 Git Hooks（Husky）
- [ ] 添加 CI/CD 配置

## 许可证

ISC

## 贡献

欢迎提交 Issue 和 Pull Request！
