/// <reference types="vite/client" />

declare module 'virtual:svg-icons-register' {
  const content: string
  export default content
}

declare module 'nprogress' {
  const nprogress: {
    start: () => void
    done: () => void
    configure: (options: object) => void
  }
  export default nprogress
}
