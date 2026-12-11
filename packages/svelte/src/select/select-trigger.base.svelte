<script lang="ts">
  import { Select, type SelectTriggerProps } from "@ark-ui/svelte/select";
  import type { ClassValue } from "tailwind-variants";
  import { selectVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: SelectTriggerProps = $props();

  const styles = selectVariants();
</script>

<Select.Trigger bind:ref class={styles.trigger({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Select.Trigger>
