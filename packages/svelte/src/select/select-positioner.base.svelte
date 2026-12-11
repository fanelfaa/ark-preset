<script lang="ts">
  import { Select, type SelectPositionerProps } from "@ark-ui/svelte/select";
  import type { ClassValue } from "tailwind-variants";
  import { selectVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: SelectPositionerProps = $props();

  const styles = selectVariants();
</script>

<Select.Positioner bind:ref class={styles.positioner({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Select.Positioner>
