import js from '@eslint/js'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import pluginVue from 'eslint-plugin-vue'
import pluginPrettier from 'eslint-plugin-prettier'
import configPrettier from 'eslint-config-prettier'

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
    extends: [js.configs.recommended],
    languageOptions: {
      // 修改5: 添加了 parser 选项
      globals: globals.browser,
      parser: tseslint.parser,
    },
    rules: {
      'no-var': 2,
      'no-sequences': 1,
      'no-extra-bind': 2,
      'no-extra-boolean-cast': 2,
      'no-extra-parens': 2,
      'no-extra-semi': 2,
      'no-trailing-spaces': 2,
      '@typescript-eslint/no-empty-function': 0,
      '@typescript-eslint/no-explicit-any': 0,
      eqeqeq: 2,
      'prettier/prettier': 'warn',
    },
  },
  // 修改7: 使用展开运算符展开配置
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
