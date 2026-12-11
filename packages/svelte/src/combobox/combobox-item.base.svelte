<script lang="ts">
  import { Combobox, type ComboboxItemProps } from "@ark-ui/svelte/combobox";
  import type { ClassValue } from "tailwind-variants";
  import { comboboxVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ComboboxItemProps = $props();

  const styles = comboboxVariants();
</script>

<Combobox.Item bind:ref class={styles.item({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Combobox.Item>
