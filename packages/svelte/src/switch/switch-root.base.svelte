<script lang="ts">
  import { Switch, type SwitchRootProps } from "@ark-ui/svelte/switch";
  import type { ClassValue } from "tailwind-variants";
  import { switchVariants } from "@ark-preset/core";

  let { ref = $bindable(null), checked = $bindable(), class: className, children, ...rest }: SwitchRootProps = $props();

  const styles = switchVariants();
</script>

<Switch.Root bind:ref bind:checked class={styles.root({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Switch.Root>
