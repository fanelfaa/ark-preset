<script lang="ts">
  import { ScrollArea, type ScrollAreaRootProps } from "@ark-ui/svelte/scroll-area";
  import type { ClassValue } from "tailwind-variants";
  import { scrollAreaVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ScrollAreaRootProps = $props();

  const styles = scrollAreaVariants();
</script>

<ScrollArea.Root bind:ref class={styles.root({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</ScrollArea.Root>
