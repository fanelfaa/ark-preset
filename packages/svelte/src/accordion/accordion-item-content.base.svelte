<script lang="ts">
  import { Accordion, type AccordionItemContentProps } from "@ark-ui/svelte/accordion";
  import type { ClassValue } from "tailwind-variants";
  import { accordionVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: AccordionItemContentProps = $props();

  const styles = accordionVariants();
</script>

<Accordion.ItemContent bind:ref class={styles.itemContent({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Accordion.ItemContent>
