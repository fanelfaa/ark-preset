<script lang="ts">
  import { RadioGroup, type RadioGroupItemProps } from "@ark-ui/svelte/radio-group";
  import type { ClassValue } from "tailwind-variants";
  import { radioGroupVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: RadioGroupItemProps = $props();

  const styles = radioGroupVariants();
</script>

<RadioGroup.Item bind:ref class={styles.item({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</RadioGroup.Item>
