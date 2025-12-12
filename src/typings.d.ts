// TypeScript 类型声明：CSS/Less/Sass Modules
declare module '*.module.css' {
  const classes: { [key: string]: string };
  export default classes;
}

declare module '*.module.less' {
  const classes: { [key: string]: string };
  export default classes;
}

declare module '*.module.scss' {
  const classes: { [key: string]: string };
  export default classes;
}

declare module '*.module.sass' {
  const classes: { [key: string]: string };
  export default classes;
}

// 非模块化的样式文件
declare module '*.css';
declare module '*.less';
declare module '*.scss';
declare module '*.sass';
