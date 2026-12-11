<script lang="ts">
  import type { MenuTriggerProps } from "@ark-ui/svelte/menu";
  import type { ButtonVariants } from "@ark-preset/core";
  import { MenuBase } from "./menu.base";

  interface Props extends MenuTriggerProps {
    variant?: ButtonVariants["variant"];
    size?: ButtonVariants["size"];
    hideIndicator?: boolean;
  }

  let {
    ref = $bindable(null),
    variant,
    size,
    hideIndicator = false,
    children,
    ...rest
  }: Props = $props();
</script>

<MenuBase.Trigger bind:ref variant={variant || "outline"} {size} {...rest}>
  {@render children?.()}
  {#if !hideIndicator}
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
        <path d="m6 9 6 6 6-6" />
      </svg>
    </MenuBase.Indicator>
  {/if}
</MenuBase.Trigger>
