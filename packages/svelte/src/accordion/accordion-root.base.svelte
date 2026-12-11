<script lang="ts">
  import { Accordion, type AccordionRootProps } from "@ark-ui/svelte/accordion";
  import type { ClassValue } from "tailwind-variants";
  import { accordionVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: AccordionRootProps = $props();

  const styles = accordionVariants();
</script>

<Accordion.Root bind:ref class={styles.root({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Accordion.Root>
