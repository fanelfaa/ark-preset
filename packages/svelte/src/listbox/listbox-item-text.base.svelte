<script lang="ts">
  import { Listbox, type ListboxItemTextProps } from "@ark-ui/svelte/listbox";
  import type { ClassValue } from "tailwind-variants";
  import { listboxVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ListboxItemTextProps = $props();

  const styles = listboxVariants();
</script>

<Listbox.ItemText bind:ref class={styles.itemText({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Listbox.ItemText>
