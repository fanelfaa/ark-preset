<script lang="ts">
  import { Checkbox, type CheckboxControlProps } from "@ark-ui/svelte/checkbox";
  import type { ClassValue } from "tailwind-variants";
  import { checkboxVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: CheckboxControlProps = $props();

  const styles = checkboxVariants();
</script>

<Checkbox.Control bind:ref class={styles.control({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Checkbox.Control>
