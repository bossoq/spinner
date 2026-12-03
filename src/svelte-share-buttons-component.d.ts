// The package ships no type declarations.
declare module 'svelte-share-buttons-component' {
  import type { Component } from 'svelte'

  type ShareButton = Component<{ url: string; class?: string } & Record<string, unknown>>

  export const Facebook: ShareButton
  export const X: ShareButton
  export const Line: ShareButton
}
