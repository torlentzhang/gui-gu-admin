# Vue 3 Admin Template

基于 Vue 3、TypeScript 和 Vite 构建的现代化前端管理模板。本项目采用最新的前端技术栈，提供了一个开箱即用的开发环境，适用于构建企业级后台管理系统。

## 技术栈

- [Vue 3](https://v3.cn.vuejs.org/) - 渐进式 JavaScript 框架
- [TypeScript](https://www.typescriptlang.org/) - JavaScript 的超集，添加了静态类型定义
- [Vite](https://vitejs.dev/) - 新一代前端构建工具，提供快速的开发体验
- [Element Plus](https://element-plus.org/zh-CN/) - 基于 Vue 3 的组件库
- [ESLint](https://eslint.org/) - JavaScript/TypeScript 代码质量检查工具
- [Prettier](https://prettier.io/) - 代码格式化工具
- [Stylelint](https://stylelint.io/) - CSS/SCSS 代码质量检查工具
- [Husky](https://typicode.github.io/husky/) - Git 钩子工具
- [Commitlint](https://commitlint.js.org/) - Git 提交信息规范工具

## 环境要求

- Node.js >= 16.x
- pnpm >= 8.x

## 快速开始

### 安装依赖

由于项目使用 pnpm 作为包管理器，请确保已安装 pnpm：

```bash
npm install -g pnpm
```

安装项目依赖：

```bash
pnpm install
```

### 开发调试

启动开发服务器：

```bash
pnpm dev
```

这将启动 Vite 开发服务器并自动在浏览器中打开应用。

### 构建项目

构建生产环境代码：

```bash
pnpm build
```

构建完成后，生成的文件将位于 `dist` 目录中。

### 预览构建结果

预览生产构建：

```bash
pnpm preview
```

### 代码质量检查

检查代码质量：

```bash
pnpm lint
```

自动修复代码问题：

```bash
pnpm fix
```

格式化代码：

```bash
pnpm format
```

检查样式代码质量：

```bash
pnpm stylelint
```

自动修复样式问题：

```bash
pnpm stylelint:fix
```

## 项目结构

```
.
├── src/                  # 源代码目录
│   ├── App.vue           # 根组件
│   ├── main.ts           # 入口文件
│   └── style.css         # 全局样式
├── scripts/              # 脚本文件
│   └── preinstall.js     # 安装前检查脚本
├── public/               # 静态资源文件夹（如果存在）
├── dist/                 # 构建输出目录
├── node_modules/         # 依赖包目录
├── .gitignore            # Git 忽略文件配置
├── index.html            # HTML 模板
├── package.json          # 项目配置文件
├── pnpm-lock.yaml        # pnpm 锁文件
├── tsconfig.json         # TypeScript 配置
├── tsconfig.app.json     # 应用 TypeScript 配置
├── tsconfig.node.json    # Node.js TypeScript 配置
├── vite.config.ts        # Vite 配置文件
├── eslint.config.js      # ESLint 配置文件
├── stylelint.config.cjs  # Stylelint 配置文件
├── commitlint.config.cjs # Commitlint 配置文件
└── README.md             # 项目说明文档
```

## 开发规范

### 代码规范

项目使用 ESLint 和 Prettier 保证代码质量与风格统一：

- 使用 Composition API `<script setup>` 语法糖
- 组件名称使用 PascalCase 命名规范
- 组件文件使用 PascalCase 或 kebab-case 命名规范

### Git 提交规范

项目使用 Commitlint 规范 Git 提交信息，提交信息必须包含以下类型前缀：

- `feat`: 新功能
- `fix`: 修复 bug
- `docs`: 文档更新
- `style`: 代码格式调整（不影响代码运行的变动）
- `refactor`: 重构（既不是新增功能，也不是修改 bug 的代码变动）
- `perf`: 性能优化
- `test`: 增加测试
- `chore`: 构建过程或辅助工具的变动

示例：

```bash
git commit -m "feat: 添加用户登录功能"
```

### 项目配置

1. TypeScript 配置分为应用配置 (`tsconfig.app.json`) 和 Node 配置 (`tsconfig.node.json`)
2. ESLint 配置了 Vue、TypeScript 和 Prettier 插件
3. Stylelint 配置了 SCSS 和 Vue 文件的样式检查规则

## 注意事项

1. 项目强制使用 pnpm 作为包管理器，禁止使用 npm 或 yarn
2. 提交代码前会自动进行代码质量检查和提交信息规范检查
3. 开发过程中建议使用 `pnpm dev` 启动开发服务器以获得热重载功能

## 许可证

[MIT](./LICENSE)
