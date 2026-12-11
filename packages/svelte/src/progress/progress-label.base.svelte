<script lang="ts">
  import { Progress, type ProgressLabelProps } from "@ark-ui/svelte/progress";
  import type { ClassValue } from "tailwind-variants";
  import { labelVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ProgressLabelProps = $props();
</script>

<Progress.Label bind:ref class={labelVariants({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Progress.Label>
