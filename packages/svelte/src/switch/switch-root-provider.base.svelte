<script lang="ts">
  import { Switch, type SwitchRootProviderProps } from "@ark-ui/svelte/switch";
  import type { ClassValue } from "tailwind-variants";
  import { switchVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: SwitchRootProviderProps = $props();

  const styles = switchVariants();
</script>

<Switch.RootProvider bind:ref class={styles.root({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Switch.RootProvider>
