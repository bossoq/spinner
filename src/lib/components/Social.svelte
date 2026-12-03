<script lang="ts">
  import { Facebook, X, Line } from 'svelte-share-buttons-component'

  let { url, title }: { url: string; title: string } = $props()
</script>

{#if url}
  <div
    class="w-full fixed top-auto bottom-4 center flex gap-2 pr-4 sm:pr-0 justify-center invisible sm:visible"
  >
    <Facebook class="h-10 w-10 rounded-full" {url} quote={title} />
    <X class="h-10 w-10 rounded-full" {url} text={title} />
    <Line class="h-10 w-10 rounded-full" {url} />
  </div>
{/if}
