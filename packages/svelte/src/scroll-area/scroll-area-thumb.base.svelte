<script lang="ts">
  import { ScrollArea, type ScrollAreaThumbProps } from "@ark-ui/svelte/scroll-area";
  import type { ClassValue } from "tailwind-variants";
  import { scrollAreaVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ScrollAreaThumbProps = $props();

  const styles = scrollAreaVariants();
</script>

<ScrollArea.Thumb bind:ref class={styles.thumb({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</ScrollArea.Thumb>
