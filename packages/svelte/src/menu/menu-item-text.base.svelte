<script lang="ts">
  import { Menu, type MenuItemTextProps } from "@ark-ui/svelte/menu";
  import type { ClassValue } from "tailwind-variants";
  import { menuVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: MenuItemTextProps = $props();

  const styles = menuVariants();
</script>

<Menu.ItemText bind:ref class={styles.itemText({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Menu.ItemText>
