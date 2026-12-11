<script lang="ts">
  import { Menu, type MenuIndicatorProps } from "@ark-ui/svelte/menu";
  import type { ClassValue } from "tailwind-variants";
  import { menuVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: MenuIndicatorProps = $props();

  const styles = menuVariants();
</script>

<Menu.Indicator bind:ref class={styles.indicator({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Menu.Indicator>
