<script lang="ts">
  import { Progress, type ProgressValueTextProps } from "@ark-ui/svelte/progress";
  import type { ClassValue } from "tailwind-variants";
  import { progressVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ProgressValueTextProps = $props();

  const styles = progressVariants();
</script>

<Progress.ValueText bind:ref class={styles.valueText({ class: className as ClassValue })} {...rest} {children} />
