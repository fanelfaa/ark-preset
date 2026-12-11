<script lang="ts">
  import { Accordion, type AccordionItemTriggerProps } from "@ark-ui/svelte/accordion";
  import type { ClassValue } from "tailwind-variants";
  import { accordionVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: AccordionItemTriggerProps = $props();

  const styles = accordionVariants();
</script>

<Accordion.ItemTrigger bind:ref class={styles.itemTrigger({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Accordion.ItemTrigger>
