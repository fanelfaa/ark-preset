<script lang="ts">
  import { Combobox, type ComboboxInputProps } from "@ark-ui/svelte/combobox";
  import type { ClassValue } from "tailwind-variants";
  import { comboboxVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ComboboxInputProps = $props();

  const styles = comboboxVariants();
</script>

<Combobox.Input bind:ref class={styles.input({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Combobox.Input>
