<script lang="ts">
  import { Menu, type MenuTriggerItemProps } from "@ark-ui/svelte/menu";
  import type { ClassValue } from "tailwind-variants";
  import { menuVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: MenuTriggerItemProps = $props();

  const styles = menuVariants();
</script>

<Menu.TriggerItem bind:ref class={styles.triggerItem({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Menu.TriggerItem>
