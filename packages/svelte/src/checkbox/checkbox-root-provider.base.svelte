<script lang="ts">
  import { Checkbox, type CheckboxRootProviderProps } from "@ark-ui/svelte/checkbox";
  import type { ClassValue } from "tailwind-variants";
  import { checkboxVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: CheckboxRootProviderProps = $props();

  const styles = checkboxVariants();
</script>

<Checkbox.RootProvider bind:ref class={styles.root({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Checkbox.RootProvider>
