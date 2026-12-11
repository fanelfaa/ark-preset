<script lang="ts">
  import { Accordion, type AccordionItemProps } from "@ark-ui/svelte/accordion";
  import type { ClassValue } from "tailwind-variants";
  import { accordionVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: AccordionItemProps = $props();

  const styles = accordionVariants();
</script>

<Accordion.Item bind:ref class={styles.item({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Accordion.Item>
