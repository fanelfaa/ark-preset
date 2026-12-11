<script lang="ts">
  import type { MenuTriggerItemProps } from "@ark-ui/svelte/menu";
  import { MenuBase } from "./menu.base";

  let { ref = $bindable(null), children, ...rest }: MenuTriggerItemProps = $props();
</script>

<MenuBase.TriggerItem bind:ref {...rest}>
  {@render children?.()}
  <MenuBase.Indicator>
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
      <path d="m9 18 6-6-6-6" />
    </svg>
  </MenuBase.Indicator>
</MenuBase.TriggerItem>
