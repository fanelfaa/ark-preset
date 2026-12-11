<script lang="ts">
  import { Select, type SelectIndicatorProps } from "@ark-ui/svelte/select";
  import type { ClassValue } from "tailwind-variants";
  import { selectVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: SelectIndicatorProps = $props();

  const styles = selectVariants();
</script>

<Select.Indicator bind:ref class={styles.indicator({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Select.Indicator>
