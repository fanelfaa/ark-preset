<script lang="ts">
  import type { MenuItemProps } from "@ark-ui/svelte/menu";
  import { MenuBase } from "./menu.base";

  let { ref = $bindable(null), children, ...rest }: MenuItemProps = $props();
</script>

<MenuBase.Item bind:ref {...rest}>
  <MenuBase.ItemText>{@render children?.()}</MenuBase.ItemText>
  <MenuBase.ItemIndicator>
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      class="size-4"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  </MenuBase.ItemIndicator>
</MenuBase.Item>
