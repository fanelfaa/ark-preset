<script lang="ts">
  import { Progress, type ProgressTrackProps } from "@ark-ui/svelte/progress";
  import type { ClassValue } from "tailwind-variants";
  import { progressVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ProgressTrackProps = $props();

  const styles = progressVariants();
</script>

<Progress.Track bind:ref class={styles.track({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Progress.Track>
