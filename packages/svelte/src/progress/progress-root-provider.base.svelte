<script lang="ts">
  import { Progress, type ProgressRootProviderProps } from "@ark-ui/svelte/progress";
  import type { ClassValue } from "tailwind-variants";
  import { progressVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ProgressRootProviderProps = $props();

  const styles = progressVariants();
</script>

<Progress.RootProvider bind:ref class={styles.root({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Progress.RootProvider>
