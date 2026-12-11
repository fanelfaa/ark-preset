<script lang="ts">
  import { Drawer, type DrawerBackdropProps } from "@ark-ui/svelte/drawer";
  import type { ClassValue } from "tailwind-variants";
  import { drawerVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: DrawerBackdropProps = $props();

  const styles = drawerVariants();
</script>

<Drawer.Backdrop bind:ref class={styles.backdrop({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Drawer.Backdrop>
