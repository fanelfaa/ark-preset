<script lang="ts">
  import { Combobox, type ComboboxListProps } from "@ark-ui/svelte/combobox";
  import type { ClassValue } from "tailwind-variants";
  import { comboboxVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ComboboxListProps = $props();

  const styles = comboboxVariants();
</script>

<Combobox.List bind:ref class={styles.list({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Combobox.List>
