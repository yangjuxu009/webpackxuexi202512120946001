# 代码质量配置指南

本项目已配置完整的代码质量保障系统，包括 ESLint、Prettier 和 Git 提交校验。

## 📋 已配置的工具

### 1. ESLint - 代码检查工具

- **版本**: 9.39.1（使用最新的 Flat Config 格式）
- **配置文件**: `eslint.config.mjs`
- **功能**:
  - TypeScript 类型检查
  - React 和 React Hooks 规则
  - 代码风格检查
  - 潜在错误检测

### 2. Prettier - 代码格式化工具

- **版本**: 3.7.4
- **配置文件**: `.prettierrc`
- **功能**:
  - 统一代码格式
  - 自动修复格式问题
  - 支持多种文件类型

### 3. Husky - Git Hooks 管理

- **版本**: 9.1.7
- **配置目录**: `.husky/`
- **功能**:
  - Git 提交前自动检查
  - 阻止不合规代码提交

### 4. lint-staged - 暂存文件检查

- **版本**: 16.2.7
- **配置**: 在 `package.json` 中
- **功能**:
  - 只检查暂存的文件
  - 提高检查速度

## 🚀 可用命令

### ESLint 命令

```bash
# 检查所有代码
pnpm run lint

# 自动修复可修复的问题
pnpm run lint:fix
```

### Prettier 命令

```bash
# 格式化所有代码
pnpm run format

# 检查代码格式（不修改）
pnpm run format:check
```

### TypeScript 命令

```bash
# 类型检查（不生成文件）
pnpm run type-check
```

## 🔧 自动格式化配置

### VSCode 设置

项目已配置 `.vscode/settings.json`，实现以下功能：

1. **保存时自动格式化**
   - 使用 Prettier 格式化
   - 自动修复 ESLint 问题
   - 移除行尾空格

2. **实时错误提示**
   - ESLint 实时检查
   - TypeScript 类型提示

### 推荐的 VSCode 扩展

在 `.vscode/extensions.json` 中已配置推荐扩展：

- ESLint (`dbaeumer.vscode-eslint`)
- Prettier (`esbenp.prettier-vscode`)
- TypeScript (`ms-vscode.vscode-typescript-next`)
- Tailwind CSS IntelliSense (`bradlc.vscode-tailwindcss`)

## 🛡️ Git 提交校验

### pre-commit Hook

每次提交前会自动执行以下检查：

1. **lint-staged**: 检查并修复暂存文件
   - 自动运行 ESLint 修复
   - 自动运行 Prettier 格式化

2. **TypeScript 类型检查**
   - 检查整个项目的类型错误
   - 发现错误会阻止提交

3. **检查流程**
   ```
   git commit
   ↓
   运行 lint-staged（修复暂存文件）
   ↓
   运行 TypeScript 类型检查
   ↓
   通过 ✅ → 提交成功
   失败 ❌ → 提交被阻止
   ```

### 示例输出

```bash
$ git commit -m "feat: add new feature"
🔍 正在进行 TypeScript 类型检查...
✅ 所有检查通过，准备提交
[main abc1234] feat: add new feature
```

## 📖 ESLint 规则说明

### 启用的规则

#### React 规则

- ✅ `react-hooks/rules-of-hooks`: 强制 Hooks 使用规则
- ✅ `react-hooks/exhaustive-deps`: 检查 useEffect 依赖
- ❌ `react/react-in-jsx-scope`: 关闭（React 17+ 不需要）

#### TypeScript 规则

- ⚠️ `@typescript-eslint/no-explicit-any`: 警告使用 any
- ⚠️ `@typescript-eslint/no-unused-vars`: 警告未使用变量
- ⚠️ `@typescript-eslint/no-non-null-assertion`: 警告使用 !

#### 通用规则

- ⚠️ `no-console`: 警告使用 console（允许 warn 和 error）
- ❌ `no-var`: 禁止使用 var
- ✅ `prefer-const`: 优先使用 const
- ✅ `eqeqeq`: 必须使用 === 和 !==
- ✅ `semi`: 必须使用分号
- ✅ `quotes`: 使用单引号

### 忽略的文件

在 `eslint.config.mjs` 中配置：

- `node_modules/`
- `dist/`
- `build/`
- `*.config.js`

## 🎨 Prettier 格式配置

### 格式规则

```json
{
  "semi": true, // 使用分号
  "singleQuote": true, // 使用单引号
  "tabWidth": 2, // 缩进 2 空格
  "trailingComma": "none", // 不使用尾随逗号
  "printWidth": 100, // 每行最多 100 字符
  "arrowParens": "always" // 箭头函数参数总是使用括号
}
```

### 支持的文件类型

- JavaScript/TypeScript (`.js`, `.jsx`, `.ts`, `.tsx`)
- JSON (`.json`)
- CSS/Less/Sass (`.css`, `.less`, `.scss`)
- Markdown (`.md`)

## 💡 最佳实践

### 1. 开发流程

```bash
# 1. 开发代码（VSCode 会自动格式化）
# 2. 提交前手动检查
pnpm run lint
pnpm run type-check

# 3. 提交代码（会自动运行 pre-commit hook）
git add .
git commit -m "feat: add new feature"

# 4. 如果提交被阻止，修复问题后重新提交
pnpm run lint:fix
pnpm run format
git commit -m "feat: add new feature"
```

### 2. 处理 ESLint 警告

如果遇到 ESLint 警告，有几种处理方式：

```typescript
// 1. 修复代码（推荐）
const value: number = 10; // 而不是 const value: any = 10;

// 2. 针对特定行禁用规则（谨慎使用）
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const value: any = getData();

// 3. 使用下划线前缀忽略未使用的变量
const _unusedVar = 'not used';
```

### 3. 绕过 Git Hook（紧急情况）

```bash
# 跳过 pre-commit hook（不推荐）
git commit --no-verify -m "emergency fix"
```

⚠️ **警告**: 只在紧急情况下使用，会跳过所有检查！

## 🐛 常见问题

### Q1: VSCode 没有自动格式化？

**A**: 确保安装了推荐的扩展，并重启 VSCode。

### Q2: Git 提交很慢？

**A**: 这是正常的，因为在运行类型检查。可以考虑：

- 只检查暂存文件（已配置）
- 优化 TypeScript 配置

### Q3: 想临时禁用某个规则？

**A**: 在文件顶部添加：

```javascript
/* eslint-disable rule-name */
```

### Q4: ESLint 和 Prettier 冲突？

**A**: 已配置 `eslint-config-prettier` 禁用冲突规则。

## 📚 相关文档

- [ESLint 文档](https://eslint.org/)
- [Prettier 文档](https://prettier.io/)
- [Husky 文档](https://typicode.github.io/husky/)
- [lint-staged 文档](https://github.com/okonet/lint-staged)

## 🔄 更新配置

如需修改规则：

1. **ESLint**: 编辑 `eslint.config.mjs`
2. **Prettier**: 编辑 `.prettierrc`
3. **Git Hooks**: 编辑 `.husky/pre-commit`
4. **lint-staged**: 编辑 `package.json` 中的 `lint-staged` 字段

修改后记得重启 VSCode 使配置生效！
