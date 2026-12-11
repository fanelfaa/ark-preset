<script lang="ts">
  import { Menu, type MenuItemIndicatorProps } from "@ark-ui/svelte/menu";
  import type { ClassValue } from "tailwind-variants";
  import { menuVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: MenuItemIndicatorProps = $props();

  const styles = menuVariants();
</script>

<Menu.ItemIndicator bind:ref class={styles.itemIndicator({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Menu.ItemIndicator>
