<script lang="ts">
  import { onDestroy, onMount } from 'svelte'
  import { fade } from 'svelte/transition'
  import { entries, winnerEntries } from '#lib/store.ts'

  let frameHandle: number | null = null
  let spinStart = 0
  let lastFrame = 0
  let angleCurrent = $state(0)
  // idle: slow continuous rotation; spinning: a spin is running; stopped: showing the winner
  let mode: 'idle' | 'spinning' | 'stopped' = 'idle'
  let isFinished = $state(false)
  let currentSegment = $state('')
  let winnerIndex = -1
  // Idle rotation: one turn every 5 seconds, in degrees per millisecond
  const idleSpeed = 360 / 5000
  // Peak spin speed in degrees per millisecond, re-rolled on every spin
  let maxSpeed = 0
  const upTime = $derived(Math.min($entries.length * 100, 10 * 100))
  const downTime = $derived(Math.min($entries.length * 1000, 10 * 1000))

  const colors = [
    'bg-red-400 dark:bg-red-600',
    'bg-sky-400 dark:bg-sky-600',
    'bg-teal-400 dark:bg-teal-600',
    'bg-amber-400 dark:bg-amber-600'
  ]

  const coordinateX = $derived((Math.sin((2 / $entries.length) * Math.PI) / 2 + 0.5) * 100) // sin(deg) / 2 + 0.5
  const coordinateY = $derived((0.5 - Math.cos((2 / $entries.length) * Math.PI) / 2) * 100) // 0.5 - cos(deg) / 2
  const clipPath = $derived(
    $entries.length > 3
      ? `polygon(50% 50%, 50% 0%, 100% 0%, ${coordinateX}% ${coordinateY}%, 50% 50%)`
      : $entries.length > 1
        ? `polygon(50% 50%, 50% 0%, 100% 0%, 100% 100%, ${coordinateX}% ${coordinateY}%, 50% 50%)`
        : `polygon(50% 50%, 50% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 0%, ${coordinateX}% ${coordinateY}%, 50% 50%)`
  )
  const textRotate = $derived(90 - 180 / $entries.length)

  const stopAnimation = () => {
    if (frameHandle !== null) cancelAnimationFrame(frameHandle)
    frameHandle = null
  }

  const startAnimation = () => {
    if (frameHandle !== null) return
    lastFrame = performance.now()
    frameHandle = requestAnimationFrame(onFrame)
  }

  const spin = () => {
    if (mode === 'spinning' || $entries.length === 0) return
    mode = 'spinning'
    isFinished = false
    maxSpeed = 9 / (Math.random() * 10 + 20)
    // Start from wherever the wheel is now; no jump
    spinStart = performance.now()
    startAnimation()
  }

  // Speed of a running spin: eases up from the idle speed, then slows to a stop
  const spinSpeed = (duration: number) => {
    if (duration < upTime) {
      return idleSpeed + (maxSpeed - idleSpeed) * Math.sin(((duration / upTime) * Math.PI) / 2)
    }
    const progress = duration / downTime
    return Math.max(maxSpeed * Math.sin(((progress + 1) * Math.PI) / 2), 0)
  }

  const onFrame = (now: number) => {
    // Cap the step so a backgrounded tab doesn't jump the wheel in one go
    const elapsed = Math.min(now - lastFrame, 100)
    lastFrame = now
    frameHandle = null

    if (mode === 'idle') {
      angleCurrent = (angleCurrent + idleSpeed * elapsed) % 360
      frameHandle = requestAnimationFrame(onFrame)
      return
    }
    if (mode !== 'spinning') return

    const duration = now - spinStart
    angleCurrent = (angleCurrent + spinSpeed(duration) * elapsed) % 360
    if (duration < downTime) {
      frameHandle = requestAnimationFrame(onFrame)
      return
    }

    if ($entries.length === 0) {
      resumeIdle()
      return
    }
    mode = 'stopped'
    winnerIndex = Math.floor(((450 - angleCurrent) % 360) / (360 / $entries.length))
    currentSegment = $entries[winnerIndex]
    isFinished = true
    winnerEntries.set([currentSegment, ...$winnerEntries])
  }

  // Close / Remove: keep the current angle and carry on rotating slowly from there
  const resumeIdle = () => {
    mode = 'idle'
    isFinished = false
    startAnimation()
  }

  // Both ignore clicks on a popup that is still fading out after a new spin started
  const handleClose = () => {
    if (mode !== 'stopped') return
    resumeIdle()
  }

  const handleRemove = () => {
    if (mode !== 'stopped') return
    entries.set($entries.filter((_, index) => index !== winnerIndex))
    resumeIdle()
  }

  onMount(startAnimation)
  onDestroy(stopAnimation)
</script>

<div
  class="w-[18rem] md:w-[24rem] lg:w-[28rem] xl:w-[32rem] 2xl:w-[48rem] aspect-square flex flex-col my-8 pb-10 justify-center items-center"
>
  <div
    class="w-[2rem] lg:w-[4rem] xl:w-[6rem] 2xl:w-[8rem] aspect-square bg-slate-200 text-black dark:bg-slate-800 dark:text-white rounded-full z-10 absolute cursor-pointer select-none"
    role="button"
    tabindex="0"
    aria-label="Spin the wheel"
    aria-disabled={$entries.length === 0}
    onclick={spin}
    onkeydown={(e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        spin()
      }
    }}
  >
    <div
      class="text-center invisible lg:visible lg:text-base xl:text-2xl 2xl:text-4xl font-bold relative top-1/3"
    >
      SPIN
    </div>
  </div>
  <div
    class="w-0 h-0 border-t-[1rem] xl:border-t-[2rem] border-t-transparent border-r-[2rem] xl:border-r-[4rem] border-r-white dark:border-r-black border-b-[1rem] xl:border-b-[2rem] border-b-transparent z-10 ml-auto self-end absolute translate-x-4 xl:translate-x-8"
  ></div>
  <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions (the SPIN control above is the keyboard-accessible way to spin) -->
  <div
    class="w-[18rem] md:w-[24rem] lg:w-[28rem] xl:w-[32rem] 2xl:w-[48rem] aspect-square absolute overflow-hidden cursor-pointer"
    style="transform: rotate({angleCurrent}deg);"
    onclick={spin}
  >
    {#if $entries.length === 0}
      <div
        class="w-full h-full rounded-full absolute bg-slate-300 dark:bg-slate-700 flex items-center justify-center p-12 text-center text-slate-700 dark:text-slate-200 text-lg lg:text-xl xl:text-2xl select-none"
      >
        This list is empty. Add entries in ⚙️ Options.
      </div>
    {/if}
    {#each $entries as segment, idx (idx)}
      <div
        class="w-[18rem] md:w-[24rem] lg:w-[28rem] xl:w-[32rem] 2xl:w-[48rem] aspect-square {colors[
          idx % 4
        ]} rounded-full absolute"
        style="clip-path: {clipPath}; transform: rotate({(360 / $entries.length) * idx}deg);"
      >
        <span
          class="w-[18rem] md:w-[24rem] lg:w-[28rem] xl:w-[32rem] 2xl:w-[48rem] pr-6 aspect-square text-white text-lg lg:text-xl xl:text-2xl 2xl:text-4xl absolute overflow-hidden"
          style="transform: rotate(-{textRotate}deg);"
        >
          <span class="w-full h-full flex justify-end items-center select-none">{segment}</span>
        </span>
      </div>
    {/each}
  </div>
  {#if isFinished}
    <div
      class="w-1/3 min-w-fit p-4 z-20 bg-slate-800 absolute rounded-md lg:rounded-2xl"
      transition:fade
    >
      <p class="text-lg lg:text-4xl text-white font-bold py-2 lg:py-4 text-center">
        The winner is {currentSegment}
      </p>
      <p class="flex flex-row gap-4 justify-center py-2 lg:py-4">
        <button
          class="w-fit p-2 lg:p-4 mt-2 lg:mt-4 bg-cyan-500 hover:bg-cyan-700 text-sm lg:text-xl text-white font-bold py-2 px-4 rounded-full"
          onclick={handleClose}
        >
          Close
        </button>
        <button
          class="w-fit p-2 lg:p-4 mt-2 lg:mt-4 bg-red-500 hover:bg-red-700 text-sm lg:text-xl text-white font-bold py-2 px-4 rounded-full"
          onclick={handleRemove}
        >
          Remove
        </button>
      </p>
    </div>
  {/if}
</div>
