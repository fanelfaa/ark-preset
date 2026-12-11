<script lang="ts">
  import { Select, type SelectControlProps } from "@ark-ui/svelte/select";
  import type { ClassValue } from "tailwind-variants";
  import { selectVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: SelectControlProps = $props();

  const styles = selectVariants();
</script>

<Select.Control bind:ref class={styles.control({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Select.Control>
