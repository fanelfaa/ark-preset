<script lang="ts">
  import { RadioGroup, type RadioGroupItemTextProps } from "@ark-ui/svelte/radio-group";
  import type { ClassValue } from "tailwind-variants";
  import { radioGroupVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: RadioGroupItemTextProps = $props();

  const styles = radioGroupVariants();
</script>

<RadioGroup.ItemText bind:ref class={styles.itemText({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</RadioGroup.ItemText>
