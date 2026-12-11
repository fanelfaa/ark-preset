<script lang="ts">
  import { Menu, type MenuItemGroupLabelProps } from "@ark-ui/svelte/menu";
  import type { ClassValue } from "tailwind-variants";
  import { menuVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: MenuItemGroupLabelProps = $props();

  const styles = menuVariants();
</script>

<Menu.ItemGroupLabel bind:ref class={styles.itemGroupLabel({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Menu.ItemGroupLabel>
