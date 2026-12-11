<script lang="ts">
  import { Listbox, type ListboxItemIndicatorProps } from "@ark-ui/svelte/listbox";
  import type { ClassValue } from "tailwind-variants";
  import { listboxVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ListboxItemIndicatorProps = $props();

  const styles = listboxVariants();
</script>

<Listbox.ItemIndicator bind:ref class={styles.itemIndicator({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Listbox.ItemIndicator>
