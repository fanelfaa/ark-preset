<script lang="ts">
  import { Combobox, type ComboboxItemIndicatorProps } from "@ark-ui/svelte/combobox";
  import type { ClassValue } from "tailwind-variants";
  import { comboboxVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ComboboxItemIndicatorProps = $props();

  const styles = comboboxVariants();
</script>

<Combobox.ItemIndicator bind:ref class={styles.itemIndicator({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Combobox.ItemIndicator>
