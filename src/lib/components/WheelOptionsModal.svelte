<script lang="ts">
  import { fade } from 'svelte/transition'
  import {
    wheelModalViewed,
    entries,
    lastSelected,
    names,
    nameChange,
    winnerEntries
  } from '#lib/store.ts'
  import { clickOutside } from '#lib/clickOutside.ts'
  import { handleWheelModalClass } from '#lib/handleModal.ts'

  let isEdit = $state(false)
  let isValidName = $state(true)
  let isValidNameLength = $state(true)
  let newName = $state('')
  let rawEntries = $state($entries.join('\n'))
  let currentMenu = $state('entries')
  const baseMenuClass = 'cursor-pointer inline-block p-2 rounded-t-lg '
  const activeMenuClass =
    baseMenuClass + 'active text-white bg-teal-800 dark:bg-teal-200 dark:text-black'
  const inactiveMenuClass =
    baseMenuClass + 'hover:text-white hover:bg-gray-900 dark:hover:bg-gray-50 dark:hover:text-black'

  const handleEntries = () => {
    entries.set(
      rawEntries
        .split('\n')
        .map((e) => e.trim())
        .filter((e) => e.length > 0)
    )
  }
  const handleMenuChange = (e: MouseEvent & { currentTarget: HTMLButtonElement }) => {
    currentMenu = e.currentTarget.id
  }
  const handleClearWinner = () => {
    winnerEntries.set([])
  }
  const handleListChange = () => {
    rawEntries = $entries.join('\n')
  }
  const handleAddList = () => {
    let n = $names.length + 1
    while ($names.includes(`Set ${n}`)) n++
    names.set([...$names, `Set ${n}`])
    handleListChange()
  }
  const handleEditList = () => {
    newName = $lastSelected
    isEdit = true
  }
  const checkName = () => {
    const name = newName.trim()
    isValidNameLength = name.length > 0
    isValidName = !($names.includes(name) && name !== $lastSelected)
  }
  const handleSubmitEdit = (e?: Event) => {
    e?.preventDefault()
    checkName()
    if (!isValidNameLength || !isValidName) return
    const name = newName.trim()
    if (name === $lastSelected) {
      isEdit = false
      newName = ''
      return
    }
    nameChange.set([$lastSelected, name])
    isEdit = false
    newName = ''
  }
  const handleDeleteList = () => {
    names.set($names.filter((e) => e !== $lastSelected))
    handleListChange()
  }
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
        use:clickOutside={(e: MouseEvent) => handleWheelModalClass(e, $wheelModalViewed, true)}
      >
        <button
          type="button"
          aria-label="Close"
          class="absolute my-2 mx-3 sm:my-3 sm:mx-4 right-0 top-0 text-black dark:text-white"
          onclick={(e: MouseEvent) => handleWheelModalClass(e, $wheelModalViewed)}
        >
          x
        </button>
        <div class="bg-white px-4 pt-2 pb-4 sm:pt-5 sm:p-6 sm:pb-4 dark:bg-slate-800">
          <div class="mt-3 sm:mt-0 sm:mx-4">
            <ul
              class="flex flex-wrap text-base font-medium text-center text-gray-900 dark:text-white"
            >
              <li class="mr-1">
                <button
                  type="button"
                  id="entries"
                  aria-current={currentMenu === 'entries' ? 'page' : undefined}
                  class={currentMenu === 'entries' ? activeMenuClass : inactiveMenuClass}
                  onclick={handleMenuChange}
                >
                  Entries
                </button>
              </li>
              <li class="mr-1">
                <button
                  type="button"
                  id="results"
                  aria-current={currentMenu === 'results' ? 'page' : undefined}
                  class={currentMenu === 'results' ? activeMenuClass : inactiveMenuClass}
                  onclick={handleMenuChange}
                >
                  Results
                </button>
              </li>
            </ul>
            <hr />
            <div class="mt-2">
              {#if currentMenu === 'entries'}
                <div class="flex flex-row gap-3 justify-center">
                  {#if isEdit}
                    <form class="flex flex-grow" onsubmit={handleSubmitEdit}>
                      <input
                        class="grow rounded-2xl px-2"
                        aria-label="List name"
                        bind:value={newName}
                        oninput={checkName}
                      />
                    </form>
                  {:else}
                    <select
                      class="grow rounded-2xl text-center"
                      aria-label="Entry list"
                      bind:value={$lastSelected}
                      onchange={handleListChange}
                    >
                      {#each $names as datasetName (datasetName)}
                        <option value={datasetName}>{datasetName}</option>
                      {/each}
                    </select>
                  {/if}
                  {#if isEdit}
                    <button
                      class="w-fit bg-blue-500 hover:bg-blue-700 disabled:bg-gray-700 text-sm sm:text-base text-white font-medium py-2 px-4 mb-2 rounded-full"
                      disabled={!isValidNameLength || !isValidName}
                      onclick={handleSubmitEdit}
                    >
                      Done
                    </button>
                  {:else}
                    <button
                      class="w-fit bg-emerald-500 hover:bg-emerald-700 text-sm sm:text-base text-white font-medium py-2 px-4 mb-2 rounded-full"
                      onclick={handleAddList}
                    >
                      Add
                    </button>
                    <button
                      class="w-fit bg-blue-500 hover:bg-blue-700 text-sm sm:text-base text-white font-medium py-2 px-4 mb-2 rounded-full"
                      onclick={handleEditList}
                    >
                      Edit
                    </button>
                    <button
                      class="w-fit bg-red-500 hover:bg-red-700 text-sm sm:text-base text-white font-medium py-2 px-4 mb-2 rounded-full"
                      onclick={handleDeleteList}
                    >
                      Delete
                    </button>
                  {/if}
                </div>
                {#if isEdit && (!isValidNameLength || !isValidName)}
                  <p class="bg-red-300 text-red-800 text-center px-1 py-1 my-2 rounded-lg">
                    {!isValidNameLength ? 'List name should be at least 1 character long' : ''}
                    {!isValidName ? 'List name already exists' : ''}
                  </p>
                {/if}
                <textarea
                  cols="30"
                  rows="10"
                  class="w-full border-2 border-gray-200 dark:border-gray-800 dark:bg-black dark:text-white rounded-lg p-2"
                  placeholder="Enter your entries here"
                  bind:value={rawEntries}
                  oninput={handleEntries}></textarea>
              {/if}
              {#if currentMenu === 'results'}
                <button
                  class="w-fit bg-red-500 hover:bg-red-700 text-sm sm:text-base text-white font-medium py-2 px-4 mb-2 rounded-full"
                  onclick={handleClearWinner}
                >
                  Clear the list
                </button>
                <textarea
                  cols="30"
                  rows="10"
                  class="w-full border-2 disabled:bg-white disabled:dark:bg-black disabled:dark:text-white border-gray-200 dark:border-gray-800 rounded-lg p-2"
                  placeholder="Winner history shows here"
                  value={$winnerEntries.join('\n')}
                  disabled></textarea>
              {/if}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
