<script lang="ts">
  import { Drawer, type DrawerGrabberIndicatorProps } from "@ark-ui/svelte/drawer";
  import type { ClassValue } from "tailwind-variants";
  import { drawerVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: DrawerGrabberIndicatorProps = $props();

  const styles = drawerVariants();
</script>

<Drawer.GrabberIndicator bind:ref class={styles.grabberIndicator({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Drawer.GrabberIndicator>
