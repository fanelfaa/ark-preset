<script lang="ts">
  import { Menu, type MenuItemGroupProps } from "@ark-ui/svelte/menu";
  import type { ClassValue } from "tailwind-variants";
  import { menuVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: MenuItemGroupProps = $props();

  const styles = menuVariants();
</script>

<Menu.ItemGroup bind:ref class={styles.itemGroup({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Menu.ItemGroup>
