<script lang="ts">
  import { Menu, type MenuRadioItemProps } from "@ark-ui/svelte/menu";
  import type { ClassValue } from "tailwind-variants";
  import { menuVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: MenuRadioItemProps = $props();

  const styles = menuVariants();
</script>

<Menu.RadioItem bind:ref class={styles.radioItem({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Menu.RadioItem>
