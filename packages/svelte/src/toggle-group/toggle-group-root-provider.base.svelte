<script lang="ts">
  import { ToggleGroup, type ToggleGroupRootProviderProps } from "@ark-ui/svelte/toggle-group";
  import type { ClassValue } from "tailwind-variants";
  import { toggleGroupVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ToggleGroupRootProviderProps = $props();

  const styles = toggleGroupVariants();
</script>

<ToggleGroup.RootProvider bind:ref class={styles.root({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</ToggleGroup.RootProvider>
