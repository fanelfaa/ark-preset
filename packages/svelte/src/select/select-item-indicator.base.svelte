<script lang="ts">
  import { Select, type SelectItemIndicatorProps } from "@ark-ui/svelte/select";
  import type { ClassValue } from "tailwind-variants";
  import { selectVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: SelectItemIndicatorProps = $props();

  const styles = selectVariants();
</script>

<Select.ItemIndicator bind:ref class={styles.itemIndicator({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Select.ItemIndicator>
