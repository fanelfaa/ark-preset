<script lang="ts">
  import { RadioGroup, type RadioGroupIndicatorProps } from "@ark-ui/svelte/radio-group";
  import type { ClassValue } from "tailwind-variants";
  import { radioGroupVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: RadioGroupIndicatorProps = $props();

  const styles = radioGroupVariants();
</script>

<RadioGroup.Indicator bind:ref class={styles.itemIndicator({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</RadioGroup.Indicator>
