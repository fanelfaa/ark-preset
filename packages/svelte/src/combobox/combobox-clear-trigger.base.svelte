<script lang="ts">
  import { Combobox, type ComboboxClearTriggerProps } from "@ark-ui/svelte/combobox";
  import type { ClassValue } from "tailwind-variants";
  import { comboboxVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ComboboxClearTriggerProps = $props();

  const styles = comboboxVariants();
</script>

<Combobox.ClearTrigger bind:ref class={styles.clearTrigger({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Combobox.ClearTrigger>
