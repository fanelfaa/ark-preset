<script lang="ts">
  import { Checkbox, type CheckboxRootProps } from "@ark-ui/svelte/checkbox";
  import type { ClassValue } from "tailwind-variants";
  import { checkboxVariants } from "@ark-preset/core";

  let { ref = $bindable(null), checked = $bindable(), class: className, children, ...rest }: CheckboxRootProps = $props();

  const styles = checkboxVariants();
</script>

<Checkbox.Root bind:ref bind:checked class={styles.root({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Checkbox.Root>
