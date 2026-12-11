<script lang="ts">
  import { Drawer, type DrawerPositionerProps } from "@ark-ui/svelte/drawer";
  import type { ClassValue } from "tailwind-variants";
  import { drawerVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: DrawerPositionerProps = $props();

  const styles = drawerVariants();
</script>

<Drawer.Positioner bind:ref class={styles.positioner({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Drawer.Positioner>
