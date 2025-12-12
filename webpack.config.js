// Webpack 完整配置文件 - 支持 React + TypeScript + Tailwind CSS + Less + Sass
const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
const TerserPlugin = require('terser-webpack-plugin');

module.exports = (env, argv) => {
  // 判断是否为生产环境
  const isProduction = argv.mode === 'production';
  const isDevelopment = !isProduction;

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
        })
    ].filter(Boolean), // 过滤掉 false 值

    // 优化配置
    optimization: {
      // 生产环境启用代码压缩
      minimize: isProduction,

      minimizer: [
        // JS 压缩
        new TerserPlugin({
          terserOptions: {
            compress: {
              arrows: false,
              collapse_vars: false,
              comparisons: false,
              computed_props: false,
              hoist_funs: false,
              hoist_props: false,
              hoist_vars: false,
              inline: false,
              loops: false,
              negate_iife: false,
              properties: false,
              reduce_funcs: false,
              reduce_vars: false,
              switches: false,
              toplevel: false,
              typeofs: false,
              booleans: true,
              if_return: true,
              sequences: true,
              unused: true,
              conditionals: true,
              dead_code: true,
              evaluate: true
            },
            mangle: {
              safari10: true
            }
          },
          parallel: true, // 多进程并行压缩
          extractComments: false // 不提取注释到单独文件
        }),

        // CSS 压缩
        new CssMinimizerPlugin()
      ],

      // 代码分割配置
      splitChunks: {
        chunks: 'all', // 所有类型的 chunk 都进行分割
        cacheGroups: {
          // React 相关库单独打包
          react: {
            test: /[\\/]node_modules[\\/](react|react-dom|react-router|react-router-dom)[\\/]/,
            name: 'react-vendor',
            priority: 20
          },
          // Ant Design 相关库单独打包
          antd: {
            test: /[\\/]node_modules[\\/](@ant-design|antd)[\\/]/,
            name: 'antd-vendor',
            priority: 15
          },
          // 其他第三方库打包
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: 'vendors',
            priority: 10,
            minChunks: 2 // 至少被 2 个 chunk 引用
          },
          // 公共代码提取
          common: {
            minChunks: 2,
            priority: 5,
            reuseExistingChunk: true,
            name: 'common'
          }
        }
      },

      // 运行时代码单独提取
      runtimeChunk: {
        name: 'runtime'
      }
    },

    // 开发服务器配置
    devServer: {
      // 服务器根目录
      static: {
        directory: path.join(__dirname, 'public')
      },
      // 端口号
      port: 3000,
      // 自动打开浏览器
      open: true,
      // 启用热模块替换
      hot: true,
      // 启用 gzip 压缩
      compress: true,
      // 启用 HTML5 History API 路由
      historyApiFallback: true,
      // 客户端配置
      client: {
        // 在浏览器中显示编译进度
        progress: true,
        // 只显示错误信息
        overlay: {
          errors: true,
          warnings: false
        }
      }
    },

    // 性能提示配置
    performance: {
      hints: isProduction ? 'warning' : false,
      maxEntrypointSize: 512000, // 入口文件最大 512KB
      maxAssetSize: 512000 // 资源文件最大 512KB
    },

    // 统计信息配置
    stats: {
      colors: true,
      modules: false,
      children: false,
      chunks: false,
      chunkModules: false
    }
  };
};
