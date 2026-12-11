<script lang="ts">
  import { Combobox, type ComboboxItemTextProps } from "@ark-ui/svelte/combobox";
  import type { ClassValue } from "tailwind-variants";
  import { comboboxVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ComboboxItemTextProps = $props();

  const styles = comboboxVariants();
</script>

<Combobox.ItemText bind:ref class={styles.itemText({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Combobox.ItemText>
