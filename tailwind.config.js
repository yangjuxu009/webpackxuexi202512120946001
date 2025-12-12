/** @type {import('tailwindcss').Config} */
module.exports = {
  // 扫描需要使用 Tailwind CSS 的文件
  content: ['./src/**/*.{js,jsx,ts,tsx}', './public/index.html'],

  // 主题配置
  theme: {
    extend: {
      // 自定义颜色
      colors: {
        primary: '#1890ff',
        success: '#52c41a',
        warning: '#faad14',
        error: '#ff4d4f',
        info: '#1890ff'
      },

      // 自定义间距
      spacing: {
        72: '18rem',
        84: '21rem',
        96: '24rem'
      },

      // 自定义字体
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif'
        ],
        mono: ['Monaco', 'Consolas', 'Courier New', 'monospace']
      },

      // 自定义屏幕断点
      screens: {
        xs: '480px',
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1536px'
      }
    }
  },

  // 插件
  plugins: [],

  // 重要性前缀（避免与 Ant Design 样式冲突）
  important: false,

  // 暗色模式配置
  darkMode: 'class' // 使用 class 策略
};
