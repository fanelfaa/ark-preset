<script lang="ts">
  import { ToggleGroup, type ToggleGroupRootProps } from "@ark-ui/svelte/toggle-group";
  import type { ClassValue } from "tailwind-variants";
  import { toggleGroupVariants } from "@ark-preset/core";

  let { ref = $bindable(null), value = $bindable(), class: className, children, ...rest }: ToggleGroupRootProps = $props();

  const styles = toggleGroupVariants();
</script>

<ToggleGroup.Root bind:ref bind:value class={styles.root({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</ToggleGroup.Root>
