<script lang="ts">
  import { Accordion, type AccordionItemIndicatorProps } from "@ark-ui/svelte/accordion";
  import type { ClassValue } from "tailwind-variants";
  import { accordionVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: AccordionItemIndicatorProps = $props();

  const styles = accordionVariants();
</script>

<Accordion.ItemIndicator bind:ref class={styles.itemIndicator({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Accordion.ItemIndicator>
