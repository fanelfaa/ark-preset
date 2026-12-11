<script lang="ts">
  import { Progress, type ProgressViewProps } from "@ark-ui/svelte/progress";
  import type { ClassValue } from "tailwind-variants";
  import { progressVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ProgressViewProps = $props();

  const styles = progressVariants();
</script>

<Progress.View bind:ref class={styles.view({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Progress.View>
