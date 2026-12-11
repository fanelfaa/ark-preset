<script lang="ts">
  import { RadioGroup, type RadioGroupItemControlProps } from "@ark-ui/svelte/radio-group";
  import type { ClassValue } from "tailwind-variants";
  import { radioGroupVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: RadioGroupItemControlProps = $props();

  const styles = radioGroupVariants();
</script>

<RadioGroup.ItemControl bind:ref class={styles.itemControl({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</RadioGroup.ItemControl>
