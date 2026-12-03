<script lang="ts">
  import { wheelModalViewed } from '#lib/store.ts'
  import { handleWheelModalClass } from '#lib/handleModal.ts'
</script>

<div class="text-xs sm:text-base fixed top-0 right-0 p-2 z-10 text-white dark:text-black">
  <button
    type="button"
    class="select-none p-2 bg-sky-800 dark:bg-sky-200 rounded-sm"
    onclick={(e) => handleWheelModalClass(e, $wheelModalViewed)}
  >
    ⚙️ Options
  </button>
</div>
