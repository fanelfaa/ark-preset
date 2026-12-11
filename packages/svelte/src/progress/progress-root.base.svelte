<script lang="ts">
  import { Progress, type ProgressRootProps } from "@ark-ui/svelte/progress";
  import type { ClassValue } from "tailwind-variants";
  import { progressVariants } from "@ark-preset/core";

  let { ref = $bindable(null), value = $bindable(), class: className, children, ...rest }: ProgressRootProps = $props();

  const styles = progressVariants();
</script>

<Progress.Root bind:ref bind:value class={styles.root({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Progress.Root>
