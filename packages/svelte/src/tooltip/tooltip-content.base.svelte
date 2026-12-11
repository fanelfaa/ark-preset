<script lang="ts">
  import { Tooltip, type TooltipContentProps } from "@ark-ui/svelte/tooltip";
  import type { ClassValue } from "tailwind-variants";
  import { tooltipVariants } from "@ark-preset/core";

  let {
    ref = $bindable(null),
    class: className,
    style,
    children,
    ...rest
  }: TooltipContentProps = $props();

  const styles = tooltipVariants();
</script>

<Tooltip.Content
  bind:ref
  class={styles.content({ class: className as ClassValue })}
  style={`--arrow-size: 10px;${style ? ` ${style}` : ""}`}
  {...rest}
>
  {@render children?.()}
</Tooltip.Content>
