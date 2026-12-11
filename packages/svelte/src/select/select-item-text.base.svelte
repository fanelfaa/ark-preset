<script lang="ts">
  import { Select, type SelectItemTextProps } from "@ark-ui/svelte/select";
  import type { ClassValue } from "tailwind-variants";
  import { selectVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: SelectItemTextProps = $props();

  const styles = selectVariants();
</script>

<Select.ItemText bind:ref class={styles.itemText({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Select.ItemText>
