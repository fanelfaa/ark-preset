<script lang="ts">
  import { Drawer, type DrawerDescriptionProps } from "@ark-ui/svelte/drawer";
  import type { ClassValue } from "tailwind-variants";
  import { drawerVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: DrawerDescriptionProps = $props();

  const styles = drawerVariants();
</script>

<Drawer.Description bind:ref class={styles.description({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Drawer.Description>
