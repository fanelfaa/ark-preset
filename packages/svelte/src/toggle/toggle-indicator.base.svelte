<script lang="ts">
  import { Toggle, type ToggleIndicatorProps } from "@ark-ui/svelte/toggle";
  import type { ClassValue } from "tailwind-variants";
  import { toggleVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ToggleIndicatorProps = $props();

  const styles = toggleVariants();
</script>

<Toggle.Indicator bind:ref class={styles.indicator({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Toggle.Indicator>
