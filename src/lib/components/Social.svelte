<script lang="ts">
  // Share links. Icons and colors adapted from svelte-share-buttons-component
  // (MIT, (c) 2020 pchynoweth), which is based on sharingbuttons.io.
  let { url, title }: { url: string; title: string } = $props()

  const links = $derived([
    {
      name: 'Facebook',
      href: `https://facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(title)}`,
      class: 'bg-[#3b5998] hover:bg-[#2d4373]',
      viewBox: '0 0 24 24',
      icon: 'facebook'
    },
    {
      name: 'X',
      href: `https://x.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
      class: 'bg-[#14171a] hover:bg-black',
      viewBox: '0 0 25 23',
      icon: 'x'
    },
    {
      name: 'Line',
      href: `https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(url)}`,
      class: 'bg-[#00b900]',
      viewBox: '0 0 512 512',
      icon: 'line'
    }
  ])
</script>

{#if url}
  <div
    class="w-full fixed top-auto bottom-4 center flex gap-2 pr-4 sm:pr-0 justify-center invisible sm:visible"
  >
    {#each links as link (link.name)}
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on {link.name}"
        class="h-10 w-10 rounded-full p-3 transition-colors duration-[25ms] ease-out {link.class}"
      >
        <svg
          aria-hidden="true"
          class="h-4 w-4 fill-white"
          viewBox={link.viewBox}
          xmlns="http://www.w3.org/2000/svg"
        >
          {#if link.icon === 'facebook'}
            <path
              d="M18.77 7.46H14.5v-1.9c0-.9.6-1.1 1-1.1h3V.5h-4.33C10.24.5 9.5 3.44 9.5 5.32v2.15h-3v4h3v12h5v-12h3.85l.42-4z"
            />
          {:else if link.icon === 'x'}
            <path
              d="M19.38 0.622803H23.06L14.98 9.79481L24.42 22.2368H17.012L11.212 14.6759L4.57199 22.2368H0.891987L9.45199 12.4268L0.411987 0.622803H8.00399L13.244 7.52972L19.38 0.622803ZM18.092 20.0834H20.132L6.93199 2.69647H4.73999L18.092 20.0834Z"
            />
          {:else}
            <path
              d="M512.017 227.437c-2.734 61.513-28.706 103.889-69.715 140.796-72.448 64.247-187.272 143.53-202.308 131.227-15.037-19.137 28.706-64.246-27.34-71.08C92.365 411.975.778 327.224.778 227.436c0-112.09 116.191-205.042 256.987-205.042 140.796 0 258.354 92.953 254.253 205.042z"
              transform="translate(0 -5.565)"
            />
            <path
              d="M413.596 223.24H367.12m46.476-49.21h-49.21v98.42h49.21m-168.135 0v-98.42l73.816 98.42v-98.42m-121.659 98.42v-98.42m-90.218 0v98.42h50.577"
              fill="none"
              stroke="#00b900"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="24.25"
            />
          {/if}
        </svg>
      </a>
    {/each}
  </div>
{/if}
