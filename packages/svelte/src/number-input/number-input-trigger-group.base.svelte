<script lang="ts">
  import type { HTMLProps } from "@ark-ui/svelte";
  import type { ClassValue } from "tailwind-variants";
  import { numberInputVariants } from "@ark-preset/core";

  let { class: className, children, ...rest }: HTMLProps<"div"> = $props();

  const styles = numberInputVariants();
</script>

<div class={styles.triggerGroup({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</div>
