<script lang="ts">
  import { Menu, type MenuContentProps } from "@ark-ui/svelte/menu";
  import type { ClassValue } from "tailwind-variants";
  import { menuVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: MenuContentProps = $props();

  const styles = menuVariants();
</script>

<Menu.Content bind:ref class={styles.content({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Menu.Content>
