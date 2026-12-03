<script lang="ts">
  // Based on code from https://stackoverflow.com/questions/59629947/how-do-i-load-an-external-js-library-in-svelte-sapper
  import { onMount } from 'svelte'

  let {
    src,
    libraryDetectionObject,
    onload,
    onerror
  }: {
    src: string
    libraryDetectionObject: string
    onload?: () => void
    onerror?: () => void
  } = $props()

  let script: HTMLScriptElement

  onMount(() => {
    if (libraryDetectionObject && libraryDetectionObject in window) {
      onload?.()
      return
    }
    script.addEventListener('load', () => onload?.())
    script.addEventListener('error', () => onerror?.())
  })
</script>

<svelte:head>
  <script bind:this={script} {src}></script>
</svelte:head>
