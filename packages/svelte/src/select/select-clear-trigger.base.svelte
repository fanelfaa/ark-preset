<script lang="ts">
  import { Select, type SelectClearTriggerProps } from "@ark-ui/svelte/select";
  import type { ClassValue } from "tailwind-variants";
  import { selectVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: SelectClearTriggerProps = $props();

  const styles = selectVariants();
</script>

<Select.ClearTrigger bind:ref class={styles.clearTrigger({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Select.ClearTrigger>
