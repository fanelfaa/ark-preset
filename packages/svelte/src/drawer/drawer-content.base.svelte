<script lang="ts">
  import { Drawer, type DrawerContentProps } from "@ark-ui/svelte/drawer";
  import type { ClassValue } from "tailwind-variants";
  import { drawerVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: DrawerContentProps = $props();

  const styles = drawerVariants();
</script>

<Drawer.Content bind:ref class={styles.content({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Drawer.Content>
