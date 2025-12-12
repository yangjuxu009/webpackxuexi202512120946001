/**
 * Webpack 5 完整配置文件
 *
 * 功能：
 * - 支持 React + TypeScript
 * - 支持多种样式预处理器（CSS/Less/Sass/Tailwind CSS）
 * - 代码分割和懒加载优化
 * - 生产环境代码压缩
 * - 开发服务器热更新
 * - 打包体积分析
 */

const path = require('path');

// === 插件导入 ===

/**
 * HtmlWebpackPlugin - HTML 模板插件
 * 作用：自动生成 HTML 文件并注入打包后的资源
 * - 自动引入所有打包后的 JS 和 CSS 文件
 * - 支持 HTML 压缩
 * - 支持自定义模板
 */
const HtmlWebpackPlugin = require('html-webpack-plugin');

/**
 * MiniCssExtractPlugin - CSS 提取插件
 * 作用：将 CSS 从 JS 文件中提取到单独的 CSS 文件
 * - 生产环境使用，减少 JS 文件体积
 * - 支持 CSS 文件缓存
 * - 提升页面加载性能
 */
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

/**
 * CssMinimizerPlugin - CSS 压缩插件
 * 作用：压缩和优化 CSS 代码
 * - 移除注释和空格
 * - 合并重复规则
 * - 优化选择器
 */
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');

/**
 * TerserPlugin - JavaScript 压缩插件
 * 作用：压缩和混淆 JavaScript 代码
 * - 代码压缩（移除空格、注释）
 * - 变量名混淆
 * - Tree Shaking 支持
 * - 多进程并行压缩
 */
const TerserPlugin = require('terser-webpack-plugin');

/**
 * BundleAnalyzerPlugin - 打包体积分析插件
 * 作用：可视化展示打包文件的大小和组成
 * - 生成交互式树状图
 * - 帮助识别大文件
 * - 优化打包体积
 * 使用：pnpm run build:analyze
 */
const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');

module.exports = (env, argv) => {
  // 判断是否为生产环境
  const isProduction = argv.mode === 'production';
  const isDevelopment = !isProduction;
  // 是否启用打包分析（通过命令行参数 --env analyze 传递）
  // 支持 --env analyze (boolean) 或 --env analyze=true (string)
  const shouldAnalyze = env?.analyze === true || env?.analyze === 'true';

  return {
    // 入口文件：应用的起始点
    entry: './src/index.tsx',

    // 输出配置
    output: {
      // 输出文件名（生产环境带 hash 用于缓存控制）
      filename: isProduction ? 'js/[name].[contenthash:8].js' : 'js/[name].js',
      // chunk 文件名
      chunkFilename: isProduction ? 'js/[name].[contenthash:8].chunk.js' : 'js/[name].chunk.js',
      // 输出目录
      path: path.resolve(__dirname, 'dist'),
      // 公共路径
      publicPath: '/',
      // 每次构建前清理输出目录
      clean: true,
      // 资源模块文件名
      assetModuleFilename: 'assets/[name].[contenthash:8][ext]'
    },

    // 模式：development 或 production
    mode: isProduction ? 'production' : 'development',

    // Source map 配置（开发环境使用详细的 source map，生产环境使用简化版）
    devtool: isProduction ? 'source-map' : 'eval-source-map',

    // 模块解析配置
    resolve: {
      // 自动解析的文件扩展名
      extensions: ['.tsx', '.ts', '.jsx', '.js', '.json'],

      // 路径别名（与 tsconfig.json 保持一致）
      alias: {
        '@': path.resolve(__dirname, 'src'),
        '@components': path.resolve(__dirname, 'src/components'),
        '@pages': path.resolve(__dirname, 'src/pages'),
        '@styles': path.resolve(__dirname, 'src/styles'),
        '@utils': path.resolve(__dirname, 'src/utils')
      }
    },

    // 模块加载规则
    module: {
      rules: [
        // TypeScript 和 JavaScript 文件处理
        {
          test: /\.(ts|tsx|js|jsx)$/,
          exclude: /node_modules/,
          use: {
            loader: 'babel-loader',
            options: {
              cacheDirectory: true, // 启用缓存，加快编译速度
              cacheCompression: false,
              envName: isProduction ? 'production' : 'development'
            }
          }
        },

        // CSS 文件处理（包括 Tailwind CSS）
        {
          test: /\.css$/,
          use: [
            // 生产环境提取 CSS 到单独文件，开发环境使用 style-loader
            isProduction ? MiniCssExtractPlugin.loader : 'style-loader',
            {
              loader: 'css-loader',
              options: {
                importLoaders: 1, // 在 css-loader 前应用的 loader 数量
                sourceMap: isDevelopment
              }
            },
            {
              loader: 'postcss-loader',
              options: {
                postcssOptions: {
                  plugins: [
                    '@tailwindcss/postcss', // Tailwind CSS v4
                    'autoprefixer' // 自动添加浏览器前缀
                  ]
                },
                sourceMap: isDevelopment
              }
            }
          ]
        },

        // Less 文件处理（Ant Design 使用 Less）
        // 1. CSS Modules 方式：*.module.less
        {
          test: /\.module\.less$/,
          use: [
            isProduction ? MiniCssExtractPlugin.loader : 'style-loader',
            {
              loader: 'css-loader',
              options: {
                importLoaders: 2,
                sourceMap: isDevelopment,
                modules: {
                  mode: 'local',
                  localIdentName: isDevelopment
                    ? '[path][name]__[local]--[hash:base64:5]'
                    : '[hash:base64]',
                  exportLocalsConvention: 'camelCaseOnly',
                  namedExport: false
                }
              }
            },
            {
              loader: 'postcss-loader',
              options: {
                postcssOptions: {
                  plugins: ['autoprefixer']
                },
                sourceMap: isDevelopment
              }
            },
            {
              loader: 'less-loader',
              options: {
                lessOptions: {
                  javascriptEnabled: true
                },
                sourceMap: isDevelopment
              }
            }
          ]
        },
        // 2. 普通 Less 文件（全局样式，如 Ant Design）
        {
          test: /\.less$/,
          exclude: /\.module\.less$/,
          use: [
            isProduction ? MiniCssExtractPlugin.loader : 'style-loader',
            {
              loader: 'css-loader',
              options: {
                importLoaders: 2,
                sourceMap: isDevelopment
              }
            },
            {
              loader: 'postcss-loader',
              options: {
                postcssOptions: {
                  plugins: ['autoprefixer']
                },
                sourceMap: isDevelopment
              }
            },
            {
              loader: 'less-loader',
              options: {
                lessOptions: {
                  // Ant Design 定制主题配置
                  modifyVars: {
                    '@primary-color': '#1890ff', // 主题色
                    '@link-color': '#1890ff',
                    '@border-radius-base': '4px'
                  },
                  javascriptEnabled: true // 允许 JavaScript
                },
                sourceMap: isDevelopment
              }
            }
          ]
        },

        // Sass/SCSS 文件处理
        {
          test: /\.(scss|sass)$/,
          use: [
            isProduction ? MiniCssExtractPlugin.loader : 'style-loader',
            {
              loader: 'css-loader',
              options: {
                importLoaders: 2,
                sourceMap: isDevelopment
              }
            },
            {
              loader: 'postcss-loader',
              options: {
                postcssOptions: {
                  plugins: ['autoprefixer']
                },
                sourceMap: isDevelopment
              }
            },
            {
              loader: 'sass-loader',
              options: {
                sourceMap: isDevelopment
              }
            }
          ]
        },

        // 图片文件处理
        {
          test: /\.(png|jpe?g|gif|svg|webp|ico)$/i,
          type: 'asset',
          parser: {
            dataUrlCondition: {
              maxSize: 8 * 1024 // 小于 8KB 的图片转为 base64
            }
          }
        },

        // 字体文件处理
        {
          test: /\.(woff|woff2|eot|ttf|otf)$/i,
          type: 'asset/resource',
          generator: {
            filename: 'fonts/[name].[contenthash:8][ext]'
          }
        }
      ]
    },

    // 插件配置
    plugins: [
      // HTML 模板插件
      new HtmlWebpackPlugin({
        template: './public/index.html',
        filename: 'index.html',
        inject: 'body',
        minify: isProduction
          ? {
              removeComments: true, // 移除注释
              collapseWhitespace: true, // 压缩空白
              removeRedundantAttributes: true,
              useShortDoctype: true,
              removeEmptyAttributes: true,
              removeStyleLinkTypeAttributes: true,
              keepClosingSlash: true,
              minifyJS: true, // 压缩 JS
              minifyCSS: true, // 压缩 CSS
              minifyURLs: true
            }
          : false
      }),

      // 生产环境提取 CSS 到单独文件
      isProduction &&
        new MiniCssExtractPlugin({
          filename: 'css/[name].[contenthash:8].css',
          chunkFilename: 'css/[name].[contenthash:8].chunk.css'
        }),

      // 打包体积分析（可选）
      // 使用方式：pnpm run build:analyze
      shouldAnalyze &&
        new BundleAnalyzerPlugin({
          analyzerMode: 'server', // 分析模式：server(启动服务器), static(生成HTML), json(生成JSON)
          openAnalyzer: true, // 自动打开浏览器
          analyzerPort: 8888 // 分析服务器端口
        })
    ].filter(Boolean), // 过滤掉 false 值

    // ============================================================
    // 优化配置
    // ============================================================
    /**
     * optimization - Webpack 优化选项
     * 作用：控制代码压缩、分割、运行时等优化行为
     */
    optimization: {
      /**
       * minimize - 是否压缩代码
       * - 生产环境启用，减小文件体积
       * - 开发环境禁用，保持可读性和快速编译
       */
      minimize: isProduction,

      /**
       * minimizer - 压缩器配置
       * 用于指定具体的压缩插件和配置
       */
      minimizer: [
        /**
         * TerserPlugin - JavaScript 压缩插件
         * 作用：压缩和混淆 JavaScript 代码，减小文件体积
         */
        new TerserPlugin({
          terserOptions: {
            // 压缩选项：移除空格、注释、简化代码
            compress: {
              // 以下选项设置为 false 以提高压缩速度，减少内存占用
              // 对于大型项目，这些优化可能导致构建时间过长
              arrows: false, // 不将箭头函数转换为普通函数
              collapse_vars: false, // 不折叠单次使用的变量
              comparisons: false, // 不优化比较表达式
              computed_props: false, // 不优化计算属性访问
              hoist_funs: false, // 不提升函数声明
              hoist_props: false, // 不提升常量属性
              hoist_vars: false, // 不提升 var 声明
              inline: false, // 不内联函数
              loops: false, // 不优化循环
              negate_iife: false, // 不对立即执行函数取反
              properties: false, // 不优化属性访问
              reduce_funcs: false, // 不内联单次引用的函数
              reduce_vars: false, // 不优化变量赋值
              switches: false, // 不优化 switch 语句
              toplevel: false, // 不移除顶层作用域未引用代码
              typeofs: false, // 不优化 typeof 调用

              // 以下选项设置为 true 以保留关键优化
              booleans: true, // 优化布尔值表达式
              if_return: true, // 优化 if/return 和 if/continue
              sequences: true, // 使用逗号运算符合并语句
              unused: true, // 移除未使用的变量和函数
              conditionals: true, // 优化条件表达式
              dead_code: true, // 移除无法到达的代码
              evaluate: true // 计算常量表达式
            },
            // 混淆选项：变量名缩短和混淆
            mangle: {
              safari10: true // 解决 Safari 10 循环迭代器 bug
            }
          },
          parallel: true, // 启用多进程并行压缩，提升构建速度
          extractComments: false // 不将注释提取到单独文件
        }),

        /**
         * CssMinimizerPlugin - CSS 压缩插件
         * 作用：压缩 CSS 代码，移除注释、空格，合并重复规则
         */
        new CssMinimizerPlugin()
      ],

      /**
       * splitChunks - 代码分割配置
       * 作用：将代码拆分成多个 chunk，提升缓存利用率和加载性能
       *
       * 策略：
       * 1. 将第三方库（node_modules）分离出来
       * 2. 将公共代码提取到单独文件
       * 3. 利用浏览器缓存，减少重复下载
       */
      splitChunks: {
        chunks: 'all', // 对所有类型的 chunk 进行分割（async、initial、all）

        /**
         * cacheGroups - 缓存组配置
         * 定义如何将模块分组到不同的 chunk 中
         * priority 数值越大，优先级越高
         */
        cacheGroups: {
          /**
           * React 相关库单独打包
           * 包括：react、react-dom、react-router 等
           * 优点：React 库变化频率低，可以长期缓存
           */
          react: {
            test: /[\\/]node_modules[\\/](react|react-dom|react-router|react-router-dom)[\\/]/,
            name: 'react-vendor', // chunk 名称
            priority: 20 // 最高优先级
          },

          /**
           * Ant Design 相关库单独打包
           * 包括：antd、@ant-design 等
           * 优点：UI 库体积大，单独打包便于缓存
           */
          antd: {
            test: /[\\/]node_modules[\\/](@ant-design|antd)[\\/]/,
            name: 'antd-vendor',
            priority: 15
          },

          /**
           * 其他第三方库打包
           * 将剩余的 node_modules 打包到 vendors
           * minChunks: 至少被 2 个 chunk 引用才会提取
           */
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: 'vendors',
            priority: 10,
            minChunks: 2 // 至少被 2 个 chunk 引用
          },

          /**
           * 公共代码提取
           * 提取被多次引用的公共模块
           * reuseExistingChunk: 复用已存在的 chunk
           */
          common: {
            minChunks: 2, // 至少被 2 个 chunk 引用
            priority: 5,
            reuseExistingChunk: true, // 如果当前 chunk 包含已被分割的模块，则复用
            name: 'common'
          }
        }
      },

      /**
       * runtimeChunk - 运行时代码单独提取
       * 作用：将 Webpack 运行时代码提取到单独文件
       *
       * 优点：
       * 1. 运行时代码包含模块映射关系，经常变化
       * 2. 提取后可以避免因运行时变化导致其他 chunk 的 hash 变化
       * 3. 提升长期缓存效果
       */
      runtimeChunk: {
        name: 'runtime' // 运行时 chunk 名称
      }
    },

    // ============================================================
    // 开发服务器配置
    // ============================================================
    /**
     * devServer - Webpack Dev Server 配置
     * 作用：提供本地开发服务器，支持热更新、代理等功能
     * 使用：pnpm run dev 或 pnpm start
     */
    devServer: {
      /**
       * static - 静态文件服务配置
       * 作用：指定静态资源目录，用于提供 HTML、图片等静态文件
       */
      static: {
        directory: path.join(__dirname, 'public') // 静态文件目录路径
      },

      /**
       * port - 开发服务器端口号
       * 默认：8080，这里设置为 3000
       */
      port: 3000,

      /**
       * open - 自动打开浏览器
       * 启动开发服务器后自动在默认浏览器中打开应用
       */
      open: true,

      /**
       * hot - 热模块替换（HMR - Hot Module Replacement）
       * 作用：在运行时更新模块，无需完全刷新页面
       * 优点：
       * - 保留应用状态
       * - 更快的开发体验
       * - 只更新修改的模块
       */
      hot: true,

      /**
       * compress - 启用 gzip 压缩
       * 作用：对开发服务器的响应内容进行 gzip 压缩
       * 优点：减少传输数据量，提升加载速度
       */
      compress: true,

      /**
       * historyApiFallback - HTML5 History API 路由支持
       * 作用：将所有 404 请求重定向到 index.html
       * 用途：支持单页应用（SPA）的客户端路由
       * 示例：访问 /dashboard 时，实际返回 index.html，由前端路由处理
       */
      historyApiFallback: true,

      /**
       * client - 客户端配置
       * 控制浏览器中显示的信息和行为
       */
      client: {
        /**
         * progress - 显示编译进度
         * 在浏览器控制台显示编译进度百分比
         */
        progress: true,

        /**
         * overlay - 错误覆盖层配置
         * 在浏览器中以全屏覆盖层显示编译错误
         */
        overlay: {
          errors: true, // 显示错误
          warnings: false // 不显示警告（避免干扰）
        }
      }
    },

    // ============================================================
    // 性能提示配置
    // ============================================================
    /**
     * performance - 性能提示配置
     * 作用：当打包文件超过指定大小时，显示警告或错误
     * 帮助开发者关注打包体积，避免性能问题
     */
    performance: {
      /**
       * hints - 提示级别
       * - false: 关闭性能提示
       * - 'warning': 显示警告（推荐）
       * - 'error': 显示错误（严格模式）
       *
       * 这里：生产环境显示警告，开发环境关闭（避免干扰）
       */
      hints: isProduction ? 'warning' : false,

      /**
       * maxEntrypointSize - 入口文件最大体积
       * 单位：字节（bytes）
       * 这里：1024000 字节 = 1000 KB ≈ 1 MB
       * 超过此大小会触发性能提示
       */
      maxEntrypointSize: 1024000, // 入口文件最大 1MB（调整后）

      /**
       * maxAssetSize - 单个资源文件最大体积
       * 单位：字节（bytes）
       * 这里：1024000 字节 = 1000 KB ≈ 1 MB
       * 超过此大小会触发性能提示
       */
      maxAssetSize: 1024000 // 资源文件最大 1MB（调整后）
    },

    // ============================================================
    // 构建统计信息配置
    // ============================================================
    /**
     * stats - 构建统计信息输出配置
     * 作用：控制在终端中显示哪些构建信息
     * 优点：精简输出，只显示关键信息
     */
    stats: {
      /**
       * colors - 彩色输出
       * 在终端中使用颜色高亮显示（提升可读性）
       */
      colors: true,

      /**
       * modules - 显示模块信息
       * false: 不显示每个模块的详细信息（精简输出）
       */
      modules: false,

      /**
       * children - 显示子编译器信息
       * false: 不显示子编译器的详细信息
       */
      children: false,

      /**
       * chunks - 显示 chunk 信息
       * false: 不显示 chunk 的详细信息
       */
      chunks: false,

      /**
       * chunkModules - 显示 chunk 中包含的模块
       * false: 不显示 chunk 内部模块列表
       */
      chunkModules: false
    }
  };
};
