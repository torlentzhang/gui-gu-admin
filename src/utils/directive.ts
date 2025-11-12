import type { App } from 'vue'
import type { DirectiveBinding } from 'vue'

/**
 * 自动聚焦指令
 * 当元素插入到DOM中时自动聚焦
 * 使用方式: v-focus 或 v-focus="true"
 */
export const focus = {
  mounted(el: HTMLElement) {
    // 对于像Element Plus这样的组件库，需要找到实际的input元素
    const input = el.querySelector('input') || el
    if (input && 'focus' in input) {
      // 使用setTimeout确保在DOM完全渲染后再聚焦
      setTimeout(() => {
        ;(input as HTMLInputElement).focus()
      }, 0)
    }
  },
  // 当组件更新时，如果值为true则重新聚焦
  updated(el: HTMLElement, binding: DirectiveBinding) {
    if (binding.value === true) {
      const input = el.querySelector('input') || el
      if (input && 'focus' in input) {
        setTimeout(() => {
          ;(input as HTMLInputElement).focus()
        }, 0)
      }
    }
  },
}

/**
 * 防抖点击指令
 * 防止短时间内重复点击
 * 使用方式: v-debounce-click="{ fn: handleClick, delay: 300 }"
 */
export const debounceClick = {
  mounted(el: HTMLElement, binding: DirectiveBinding) {
    const { fn, delay = 300 } = binding.value
    let timer: number | null = null

    el.addEventListener('click', () => {
      if (timer) {
        clearTimeout(timer)
      }
      timer = window.setTimeout(() => {
        fn()
        timer = null
      }, delay)
    })
  },
}

/**
 * 权限控制指令
 * 根据用户权限决定是否显示元素
 * 使用方式: v-permission="'edit'" 或 v-permission="['edit', 'delete']"
 */
export const permission = {
  mounted(el: HTMLElement, binding: DirectiveBinding) {
    // 这里需要根据实际项目的权限系统获取用户权限
    // 以下为示例，实际项目中应该从store或localStorage等获取
    const userPermissions = ['view', 'edit'] // 模拟用户拥有的权限

    const requiredPermission = binding.value
    let hasPermission = false

    if (Array.isArray(requiredPermission)) {
      // 如果是权限数组，检查用户是否拥有其中任一权限
      hasPermission = requiredPermission.some((perm) => userPermissions.includes(perm))
    } else if (typeof requiredPermission === 'string') {
      // 如果是单个权限字符串，检查用户是否拥有该权限
      hasPermission = userPermissions.includes(requiredPermission)
    }

    // 如果没有权限，隐藏元素
    if (!hasPermission) {
      el.style.display = 'none'
    }
  },
}

/**
 * 拖拽指令
 * 允许元素拖拽
 * 使用方式: v-drag
 */
export const drag = {
  mounted(el: HTMLElement) {
    el.style.cursor = 'move'

    el.addEventListener('mousedown', (e) => {
      const disX = e.clientX - el.offsetLeft
      const disY = e.clientY - el.offsetTop

      const handleMouseMove = (e: MouseEvent) => {
        const left = e.clientX - disX
        const top = e.clientY - disY

        el.style.left = `${left}px`
        el.style.top = `${top}px`
        el.style.position = 'absolute'
      }

      const handleMouseUp = () => {
        document.removeEventListener('mousemove', handleMouseMove)
        document.removeEventListener('mouseup', handleMouseUp)
      }

      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)

      // 阻止默认行为
      e.preventDefault()
    })
  },
}

/**
 * 注册所有自定义指令
 * @param app Vue应用实例
 */
export function registerDirectives(app: App): void {
  // 注册自动聚焦指令
  app.directive('focus', focus)
  // 注册防抖点击指令
  app.directive('debounce-click', debounceClick)
  // 注册权限控制指令
  app.directive('permission', permission)
  // 注册拖拽指令
  app.directive('drag', drag)
}

// 默认导出所有指令和注册函数
export default {
  focus,
  debounceClick,
  permission,
  drag,
  registerDirectives,
}
