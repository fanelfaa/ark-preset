<script lang="ts">
  import { Menu, type MenuItemProps } from "@ark-ui/svelte/menu";
  import type { ClassValue } from "tailwind-variants";
  import { menuVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: MenuItemProps = $props();

  const styles = menuVariants();
</script>

<Menu.Item bind:ref class={styles.item({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Menu.Item>
