<script lang="ts">
  import { Menu, type MenuSeparatorProps } from "@ark-ui/svelte/menu";
  import type { ClassValue } from "tailwind-variants";
  import { menuVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: MenuSeparatorProps = $props();

  const styles = menuVariants();
</script>

<Menu.Separator bind:ref class={styles.separator({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Menu.Separator>
