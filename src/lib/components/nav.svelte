<script>
  import { page } from "$app/state";
  import logo from "#lib/img/logo_no-bg.svg";
  import { twMerge } from "tailwind-merge";
  let { class: classString } = $props();

  let path = $derived(page.url.pathname);

  const links = [
    { href: "/", label: "Hjem" },
    { href: "/articles", label: "Artikler" },
    { href: "https://shop.blalange.org", label: "Merch", newTab: true },
  ];
</script>

<nav class={twMerge("bg-secondary w-full", classString)}>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex items-center justify-between h-20">
      <!-- Logo Left -->
      <div class="shrink-0 flex items-center">
        <img src={logo} alt="Logo" class="h-14 w-14" />
      </div>
      <!-- Links Center -->
      <div class="flex-1 flex justify-center">
        <div class="flex space-x-4 ibm-plex-sans">
          {#each links as link}
            <a
              href={link.href}
              target={link.newTab ? "_blank" : ""}
              class={"text-secondary-content hover:brightness-75 px-3 py-2 rounded-md text-md font-medium " +
                (path === link.href ? "current-page" : "not-current-page")}>{link.label}</a
            >
          {/each}
        </div>
      </div>
      <div class="w-14 shrink-0" aria-hidden="true"></div>
    </div>
  </div>
</nav>

<style>
  @reference "../../app.css";
  .current-page {
    @apply font-bold;
  }
</style>
