<script lang="ts">
  import { Popover, type PopoverContentProps } from "@ark-ui/svelte/popover";
  import type { ClassValue } from "tailwind-variants";
  import { popoverVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, style, children, ...rest }: PopoverContentProps = $props();

  const styles = popoverVariants();
</script>

<Popover.Content
  bind:ref
  class={styles.content({ class: className as ClassValue })}
  style={`--arrow-size: 10px;${style ? ` ${style}` : ""}`}
  {...rest}
>
  {@render children?.()}
</Popover.Content>
