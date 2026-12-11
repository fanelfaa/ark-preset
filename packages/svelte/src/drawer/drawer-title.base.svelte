<script lang="ts">
  import { Drawer, type DrawerTitleProps } from "@ark-ui/svelte/drawer";
  import type { ClassValue } from "tailwind-variants";
  import { drawerVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: DrawerTitleProps = $props();

  const styles = drawerVariants();
</script>

<Drawer.Title bind:ref class={styles.title({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Drawer.Title>
