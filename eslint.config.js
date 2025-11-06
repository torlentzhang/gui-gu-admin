import js from '@eslint/js' // 引入 js 插件
import globals from 'globals' // 引入 globals 插件
import tseslint from 'typescript-eslint' // 引入 typescript-eslint 插件
import pluginVue from 'eslint-plugin-vue' // 引入 eslint-plugin-vue 插件
import pluginPrettier from 'eslint-plugin-prettier' // 引入 eslint-plugin-prettier 插件
import configPrettier from 'eslint-config-prettier' // 引入 eslint-config-prettier 插件

// 修改2: 使用数组而不是 defineConfig 函数
export default [
  {
    ignores: ['dist', 'node_modules'],
    files: ['**/*.{js,mjs,cjs,ts,mts,cts,vue}'],
    // 修改3: 正确配置插件，添加了 vue 插件
    plugins: {
      js,
      vue: pluginVue,
      prettier: pluginPrettier,
    },
    // 修改4: 使用 configs 而不是字符串
    languageOptions: {
      // 修改5: 添加了 parser 选项
      globals: globals.browser,
      parser: tseslint.parser,
    },
    rules: {
      'no-var': 2, // 禁止使用 var
      'no-sequences': 1, // 禁止使用不必要的括号
      'no-extra-bind': 2, // 禁止不必要的 bind
      'no-extra-boolean-cast': 2, // 禁止使用不必要的布尔转换
      'no-extra-parens': 2, // 禁止使用不必要的括号
      'no-extra-semi': 2, // 禁止使用不必要的分号
      'no-trailing-spaces': 2, // 禁止使用不必要的空格
      '@typescript-eslint/no-empty-function': 0, // 禁止使用空函数
      '@typescript-eslint/no-explicit-any': 0, // 禁止使用 any
      eqeqeq: 2, // 要求使用 === 和 !==
      'prettier/prettier': 'warn', // 使用 prettier
    },
  },
  // 修改7: 使用展开运算符展开配置
  js.configs.recommended, // 直接引用 js.configs.recommended，因为它是一个配置对象而不是数组
  ...tseslint.configs.recommended,
  ...pluginVue.configs['flat/essential'],
  configPrettier,
  {
    files: ['**/*.vue'],
    languageOptions: {
      // 修改8: 添加了 parser 选项
      parser: pluginVue.parser,
      parserOptions: {
        parser: tseslint.parser,
        ecmaVersion: 2020,
        sourceType: 'module',
      },
    },
    rules: {
      'vue/component-name-in-template-casing': ['error', 'PascalCase'],
      'vue/define-macros-order': [
        'error',
        {
          order: ['defineProps', 'defineEmits'],
        },
      ],
      // 修改9: 将 prettier/prettier 规则移到特定文件类型配置中，并设置为 warn
      'prettier/prettier': 'warn',
    },
  },
  // 修改10: 添加了专门针对 prettier 的配置部分
  {
    files: ['**/*.{js,ts,vue}'],
    rules: {
      'prettier/prettier': ['warn', {}, { usePrettierrc: true }],
    },
  },
]
