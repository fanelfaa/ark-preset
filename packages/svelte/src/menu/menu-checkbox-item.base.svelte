<script lang="ts">
  import { Menu, type MenuCheckboxItemProps } from "@ark-ui/svelte/menu";
  import type { ClassValue } from "tailwind-variants";
  import { menuVariants } from "@ark-preset/core";

  let { ref = $bindable(null), checked = $bindable(false), class: className, children, ...rest }: MenuCheckboxItemProps = $props();

  const styles = menuVariants();
</script>

<Menu.CheckboxItem bind:ref bind:checked class={styles.checkboxItem({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Menu.CheckboxItem>
