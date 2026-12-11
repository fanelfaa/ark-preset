<script lang="ts">
  import { Drawer, type DrawerCloseTriggerProps } from "@ark-ui/svelte/drawer";
  import type { ClassValue } from "tailwind-variants";
  import { drawerVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: DrawerCloseTriggerProps = $props();

  const styles = drawerVariants();
</script>

<Drawer.CloseTrigger bind:ref class={styles.closeTrigger({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Drawer.CloseTrigger>
