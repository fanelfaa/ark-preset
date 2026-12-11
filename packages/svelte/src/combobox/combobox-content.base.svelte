<script lang="ts">
  import { Combobox, type ComboboxContentProps } from "@ark-ui/svelte/combobox";
  import type { ClassValue } from "tailwind-variants";
  import { comboboxVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ComboboxContentProps = $props();

  const styles = comboboxVariants();
</script>

<Combobox.Content bind:ref class={styles.content({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Combobox.Content>
