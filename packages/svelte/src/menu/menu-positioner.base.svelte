<script lang="ts">
  import { Menu, type MenuPositionerProps } from "@ark-ui/svelte/menu";
  import type { ClassValue } from "tailwind-variants";
  import { menuVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: MenuPositionerProps = $props();

  const styles = menuVariants();
</script>

<Menu.Positioner bind:ref class={styles.positioner({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Menu.Positioner>
