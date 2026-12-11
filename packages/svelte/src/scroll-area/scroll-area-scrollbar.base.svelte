<script lang="ts">
  import { ScrollArea, type ScrollAreaScrollbarProps } from "@ark-ui/svelte/scroll-area";
  import type { ClassValue } from "tailwind-variants";
  import { scrollAreaVariants } from "@ark-preset/core";

  let {
    ref = $bindable(null),
    orientation,
    class: className,
    children,
    ...rest
  }: ScrollAreaScrollbarProps = $props();

  const styles = scrollAreaVariants();
</script>

<ScrollArea.Scrollbar
  bind:ref
  {orientation}
  class={styles.scrollbar({ orientation, class: className as ClassValue })}
  {...rest}
>
  {@render children?.()}
</ScrollArea.Scrollbar>
