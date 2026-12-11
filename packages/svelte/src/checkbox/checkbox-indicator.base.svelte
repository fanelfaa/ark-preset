<script lang="ts">
  import { Checkbox, type CheckboxIndicatorProps } from "@ark-ui/svelte/checkbox";
  import type { ClassValue } from "tailwind-variants";
  import { checkboxVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: CheckboxIndicatorProps = $props();

  const styles = checkboxVariants();
</script>

<Checkbox.Indicator bind:ref class={styles.indicator({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Checkbox.Indicator>
