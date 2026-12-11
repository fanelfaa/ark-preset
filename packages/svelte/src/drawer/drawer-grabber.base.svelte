<script lang="ts">
  import { Drawer, type DrawerGrabberProps } from "@ark-ui/svelte/drawer";
  import type { ClassValue } from "tailwind-variants";
  import { drawerVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: DrawerGrabberProps = $props();

  const styles = drawerVariants();
</script>

<Drawer.Grabber bind:ref class={styles.grabber({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Drawer.Grabber>
