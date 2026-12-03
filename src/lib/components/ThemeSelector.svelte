<script lang="ts">
  import { darkTheme } from '#lib/store.ts'

  let { themeIcons }: { themeIcons: string[] } = $props()
</script>

<div class="text-xs sm:text-base fixed top-0 left-0 p-2 z-10 text-white dark:text-black">
  <button
    type="button"
    onclick={() => ($darkTheme = !$darkTheme)}
    class="select-none p-2 bg-sky-800 dark:bg-sky-200 rounded-sm"
  >
    {$darkTheme ? themeIcons[0] : themeIcons[1]}
  </button>
</div>
