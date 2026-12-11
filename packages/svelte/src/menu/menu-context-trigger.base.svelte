<script lang="ts">
  import { Menu, type MenuContextTriggerProps } from "@ark-ui/svelte/menu";
  import type { ClassValue } from "tailwind-variants";
  import { menuVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: MenuContextTriggerProps = $props();

  const styles = menuVariants();
</script>

<Menu.ContextTrigger bind:ref class={styles.contextTrigger({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Menu.ContextTrigger>
