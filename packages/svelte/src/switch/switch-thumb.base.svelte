<script lang="ts">
  import { Switch, type SwitchThumbProps } from "@ark-ui/svelte/switch";
  import type { ClassValue } from "tailwind-variants";
  import { switchVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: SwitchThumbProps = $props();

  const styles = switchVariants();
</script>

<Switch.Thumb bind:ref class={styles.thumb({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Switch.Thumb>
