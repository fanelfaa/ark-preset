<script lang="ts">
  import { Menu, type MenuArrowProps } from "@ark-ui/svelte/menu";
  import type { ClassValue } from "tailwind-variants";
  import { menuVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: MenuArrowProps = $props();

  const styles = menuVariants();
</script>

<Menu.Arrow bind:ref class={styles.arrow({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Menu.Arrow>
