// ESLint 配置文件（Flat Config 格式）
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import reactPlugin from 'eslint-plugin-react';
import reactHooksPlugin from 'eslint-plugin-react-hooks';
import prettierConfig from 'eslint-config-prettier';

export default tseslint.config(
  // 忽略的文件和目录
  {
    ignores: [
      'node_modules/**',
      'dist/**',
      'build/**',
      '*.config.js',
      '.eslintrc.js'
    ]
  },

  // JavaScript 推荐规则
  js.configs.recommended,

  // TypeScript 推荐规则
  ...tseslint.configs.recommended,

  // React 和自定义规则
  {
    files: ['**/*.{ts,tsx,js,jsx}'],

    plugins: {
      react: reactPlugin,
      'react-hooks': reactHooksPlugin
    },

    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        ecmaFeatures: {
          jsx: true
        },
        project: './tsconfig.json'
      },
      globals: {
        // 浏览器环境全局变量
        window: 'readonly',
        document: 'readonly',
        navigator: 'readonly',
        console: 'readonly',
        setTimeout: 'readonly',
        clearTimeout: 'readonly',
        setInterval: 'readonly',
        clearInterval: 'readonly',
        // Node.js 环境全局变量
        process: 'readonly',
        __dirname: 'readonly',
        __filename: 'readonly',
        module: 'readonly',
        require: 'readonly',
        exports: 'readonly',
        global: 'readonly',
        Buffer: 'readonly'
      }
    },

    settings: {
      react: {
        version: 'detect' // 自动检测 React 版本
      }
    },

    rules: {
      // React 规则
      'react/react-in-jsx-scope': 'off', // React 17+ 不需要导入 React
      'react/prop-types': 'off', // 使用 TypeScript，不需要 PropTypes
      'react/jsx-uses-react': 'off',
      'react/jsx-uses-vars': 'error',
      'react/jsx-no-undef': 'error',

      // React Hooks 规则
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',

      // TypeScript 规则
      '@typescript-eslint/no-explicit-any': 'warn', // 警告使用 any
      '@typescript-eslint/no-unused-vars': [
        'warn',
        {
          argsIgnorePattern: '^_', // 忽略以 _ 开头的参数
          varsIgnorePattern: '^_' // 忽略以 _ 开头的变量
        }
      ],
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      '@typescript-eslint/no-non-null-assertion': 'warn',

      // 通用规则
      'no-console': ['warn', { allow: ['warn', 'error'] }], // 警告使用 console.log
      'no-debugger': 'warn',
      'no-var': 'error', // 禁止使用 var
      'prefer-const': 'error', // 优先使用 const
      'prefer-arrow-callback': 'warn', // 优先使用箭头函数
      'no-multiple-empty-lines': ['error', { max: 1 }], // 最多一个空行
      'eqeqeq': ['error', 'always'], // 必须使用 === 和 !==
      'curly': ['error', 'all'], // 所有控制语句必须使用大括号
      'no-trailing-spaces': 'error', // 禁止行尾空格
      'comma-dangle': ['error', 'never'], // 禁止尾随逗号
      'semi': ['error', 'always'], // 必须使用分号
      'quotes': ['error', 'single', { avoidEscape: true }], // 使用单引号
      'indent': ['error', 2, { SwitchCase: 1 }], // 2 空格缩进
      'max-len': [
        'warn',
        {
          code: 120, // 最大行长度
          ignoreUrls: true,
          ignoreStrings: true,
          ignoreTemplateLiterals: true,
          ignoreRegExpLiterals: true
        }
      ]
    }
  },

  // Prettier 配置（禁用与 Prettier 冲突的规则）
  prettierConfig
);
