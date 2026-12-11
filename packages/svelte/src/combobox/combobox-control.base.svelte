<script lang="ts">
  import { Combobox, type ComboboxControlProps } from "@ark-ui/svelte/combobox";
  import type { ClassValue } from "tailwind-variants";
  import { comboboxVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ComboboxControlProps = $props();

  const styles = comboboxVariants();
</script>

<Combobox.Control bind:ref class={styles.control({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Combobox.Control>
