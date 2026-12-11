<script lang="ts">
  import { Combobox, type ComboboxEmptyProps } from "@ark-ui/svelte/combobox";
  import type { ClassValue } from "tailwind-variants";
  import { comboboxVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ComboboxEmptyProps = $props();

  const styles = comboboxVariants();
</script>

<Combobox.Empty bind:ref class={styles.empty({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Combobox.Empty>
