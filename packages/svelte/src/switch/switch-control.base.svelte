<script lang="ts">
  import { Switch, type SwitchControlProps } from "@ark-ui/svelte/switch";
  import type { ClassValue } from "tailwind-variants";
  import { switchVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: SwitchControlProps = $props();

  const styles = switchVariants();
</script>

<Switch.Control bind:ref class={styles.control({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Switch.Control>
