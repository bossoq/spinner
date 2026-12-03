import type { Action } from 'svelte/action'

/** Calls `handler` when a click lands outside the element. */
export const clickOutside: Action<HTMLElement, (event: MouseEvent) => void> = (node, handler) => {
  let callback = handler

  const handleClick = (e: MouseEvent) => {
    const elem = e.target as Node
    if (node && !node.contains(elem) && !e.defaultPrevented) {
      callback?.(e)
    }
  }

  document.addEventListener('click', handleClick, true)

  return {
    update(newHandler) {
      callback = newHandler
    },
    destroy() {
      document.removeEventListener('click', handleClick, true)
    }
  }
}
