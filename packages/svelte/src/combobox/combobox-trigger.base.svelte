<script lang="ts">
  import { Combobox, type ComboboxTriggerProps } from "@ark-ui/svelte/combobox";
  import type { ClassValue } from "tailwind-variants";
  import { comboboxVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ComboboxTriggerProps = $props();

  const styles = comboboxVariants();
</script>

<Combobox.Trigger bind:ref class={styles.trigger({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Combobox.Trigger>
