<script lang="ts">
  import { fade } from 'svelte/transition'
  import { modalViewed } from '#lib/store.ts'
  import { clickOutside } from '#lib/clickOutside.ts'
  import { handleModalClass } from '#lib/handleModal.ts'
</script>

<div
  class="fixed z-50 inset-0 overflow-y-auto"
  aria-labelledby="modal-title"
  role="dialog"
  aria-modal="true"
  transition:fade
>
  <div
    class="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0"
  >
    <div class="fixed inset-0 bg-gray-500/75">
      <span class="hidden sm:inline-block sm:align-middle h-1/2 sm:h-screen" aria-hidden="true">
        &#8203;
      </span>
      <div
        class="relative inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full"
        use:clickOutside={(e: MouseEvent) => handleModalClass(e, $modalViewed, true)}
      >
        <button
          type="button"
          aria-label="Close"
          class="absolute my-2 mx-3 sm:my-3 sm:mx-4 right-0 top-0 text-black dark:text-white"
          onclick={(e: MouseEvent) => handleModalClass(e, $modalViewed)}
        >
          x
        </button>
        <div class="bg-white px-4 pt-2 pb-4 sm:pt-5 sm:p-6 sm:pb-4 dark:bg-slate-800">
          <div class="sm:flex sm:items-start">
            <div class="w-full mt-3 text-center sm:mt-0 sm:mx-4 sm:text-left dark:text-white">
              <h3 class="text-base leading-6 font-medium text-gray-900 dark:text-white">
                Spinner using Sveltekit
              </h3>
              <div class="mt-2">
                <p class="text-sm text-gray-500 dark:text-gray-300">Free Spinner using Sveltekit</p>
              </div>
              <hr class="my-2" />
              <div class="mt-2">
                <h3 class="text-base font-medium underline">Changelog</h3>
                <h4 class="text-sm font-medium text-left mt-2">v0.6.1</h4>
                <div class="flex flex-col mt-1 w-full justify-between text-left">
                  <p class="text-sm text-gray-500 dark:text-white">Smooth moves 🎡</p>
                  <div class="text-sm text-gray-500 dark:text-white">
                    <ul class="list-disc pl-4">
                      <li>The wheel no longer jumps when you press spin</li>
                      <li>After Close / Remove the wheel keeps turning from where it stopped</li>
                    </ul>
                  </div>
                </div>
                <h4 class="text-sm font-medium text-left mt-2">v0.6.0</h4>
                <div class="flex flex-col mt-1 w-full justify-between text-left">
                  <p class="text-sm text-gray-500 dark:text-white">Fresh & fixed! 🛠️</p>
                  <div class="text-sm text-gray-500 dark:text-white">
                    <ul class="list-disc pl-4">
                      <li>Upgraded to the latest SvelteKit, Svelte & Tailwind</li>
                      <li>Smoother wheel animation</li>
                      <li>Your light / dark mode choice is now remembered</li>
                      <li>Empty lists show a hint instead of spinning to a blank winner</li>
                      <li>Fixed a crash when adding a list after deleting one</li>
                      <li>Blank lines no longer become empty slices</li>
                      <li>"Remove" now removes the slice that actually won</li>
                      <li>Share to X instead of Twitter</li>
                    </ul>
                  </div>
                </div>
                <h4 class="text-sm font-medium text-left mt-2">v0.5.0</h4>
                <div class="flex flex-col mt-1 w-full justify-between text-left">
                  <p class="text-sm text-gray-500 dark:text-white">More Features! 👏🏻</p>
                  <div class="text-sm text-gray-500 dark:text-white">
                    <ul class="list-disc pl-4">
                      <li>Support Multiple Entries Lists</li>
                      <li>Add new list / rename list / delete list</li>
                      <li>
                        Add more randomness to spinner (I still don't know what the result will be
                        lol)
                      </li>
                    </ul>
                  </div>
                </div>
                <h4 class="text-sm font-medium text-left mt-2">v0.4.0</h4>
                <div class="flex flex-col mt-1 w-full justify-between text-left">
                  <p class="text-sm text-gray-500 dark:text-white">Responsive! 📱</p>
                  <div class="text-sm text-gray-500 dark:text-white">
                    <ul class="list-disc pl-4">
                      <li>Looks better on smaller screen</li>
                      <li>Looks best on both light & dark mode</li>
                    </ul>
                  </div>
                </div>
                <h4 class="text-sm font-medium text-left mt-2">v0.3.0</h4>
                <div class="flex flex-col mt-1 w-full justify-between text-left">
                  <p class="text-sm text-gray-500 dark:text-white">Basic functionality 💪🏻</p>
                  <div class="text-sm text-gray-500 dark:text-white">
                    <ul class="list-disc pl-4">
                      <li>Add options modal for entries & winner history</li>
                      <li>Save entries to localStorage</li>
                      <li>Show winner in modal instead of simple text</li>
                    </ul>
                  </div>
                </div>
                <h4 class="text-sm font-medium text-left mt-2">v0.2.0</h4>
                <div class="flex flex-col mt-1 w-full justify-between text-left">
                  <p class="text-sm text-gray-500 dark:text-white">We have wheel now 🤟🏻</p>
                  <div class="text-sm text-gray-500 dark:text-white">
                    <ul class="list-disc pl-4">
                      <li>Add spinning wheel</li>
                      <li>Spinnable!</li>
                      <li>Can calculate the winner</li>
                    </ul>
                  </div>
                </div>
                <h4 class="text-sm font-medium text-left mt-2">v0.1.0</h4>
                <div class="flex flex-col mt-1 w-full justify-between text-left">
                  <p class="text-sm text-gray-500 dark:text-white">
                    Not functional! Just update info!
                  </p>
                  <div class="text-sm text-gray-500 dark:text-white">
                    <ul class="list-disc pl-4">
                      <li>Update General Information</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
