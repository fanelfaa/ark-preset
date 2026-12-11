<script lang="ts">
  import { Progress, type ProgressRangeProps } from "@ark-ui/svelte/progress";
  import type { ClassValue } from "tailwind-variants";
  import { progressVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ProgressRangeProps = $props();

  const styles = progressVariants();
</script>

<Progress.Range bind:ref class={styles.range({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Progress.Range>
