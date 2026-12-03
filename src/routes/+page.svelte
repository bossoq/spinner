<script lang="ts">
  import { onMount, onDestroy } from 'svelte'
  import Wheel from '#lib/components/Wheel.svelte'

  let head = $state(['S', 'P', 'I', 'N', 'N', 'E', 'R'])
  let titleInterval: ReturnType<typeof setInterval> | null = null
  const headClassBase = 'w-11 h-11 sm:w-14 sm:h-14 px-4 py-2 rounded-xl sm:rounded-2xl text-center'
  const headClassMod = headClassBase + ' bg-white dark:bg-black text-teal-800 dark:text-teal-200'
  let headClass = $state([headClassMod, headClassBase])

  const handleTitleChange = () => {
    titleInterval = setInterval(() => {
      if (head[4] === 'N') {
        head[4] = 'เ'
        head[5] = 'น้'
        head[6] = 'อ'
      } else {
        head[4] = 'N'
        head[5] = 'E'
        head[6] = 'R'
      }
      headClass = [...headClass.slice(1), headClass[0]]
    }, 1000)
  }
  const stopTitleChange = () => {
    if (titleInterval) clearInterval(titleInterval)
  }

  onMount(() => {
    handleTitleChange()
  })
  onDestroy(() => {
    stopTitleChange()
  })
</script>

<div class="w-full h-screen flex flex-col justify-center items-center bg-white dark:bg-black">
  <h1
    class="text-xl sm:text-3xl lg:text-4xl text-white bg-teal-800 dark:text-black dark:bg-teal-200 p-1 sm:p-2 lg:p-4 rounded-2xl font-bold select-none flex flex-row gap-1 sm:gap-2 lg:gap-5"
  >
    {#each head as h, i (i)}
      <span class={headClass[i % 2]}>{h}</span>
    {/each}
  </h1>
  <Wheel />
</div>
