<script lang="ts">
  import { ScrollArea, type ScrollAreaCornerProps } from "@ark-ui/svelte/scroll-area";
  import type { ClassValue } from "tailwind-variants";
  import { scrollAreaVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ScrollAreaCornerProps = $props();

  const styles = scrollAreaVariants();
</script>

<ScrollArea.Corner bind:ref class={styles.corner({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</ScrollArea.Corner>
