<script lang="ts">
  import { Combobox, type ComboboxPositionerProps } from "@ark-ui/svelte/combobox";
  import type { ClassValue } from "tailwind-variants";
  import { comboboxVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ComboboxPositionerProps = $props();

  const styles = comboboxVariants();
</script>

<Combobox.Positioner bind:ref class={styles.positioner({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Combobox.Positioner>
