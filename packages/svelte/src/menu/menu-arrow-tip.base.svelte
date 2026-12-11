<script lang="ts">
  import { Menu, type MenuArrowTipProps } from "@ark-ui/svelte/menu";
  import type { ClassValue } from "tailwind-variants";
  import { menuVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: MenuArrowTipProps = $props();

  const styles = menuVariants();
</script>

<Menu.ArrowTip bind:ref class={styles.arrowTip({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Menu.ArrowTip>
