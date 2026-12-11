<script lang="ts">
  import type { AccordionItemTriggerProps } from "@ark-ui/svelte/accordion";
  import { AccordionBase } from "./accordion.base";

  let { ref = $bindable(null), children, ...rest }: AccordionItemTriggerProps = $props();
</script>

<AccordionBase.ItemTrigger bind:ref {...rest}>
  {@render children?.()}
  <AccordionBase.ItemIndicator>
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  </AccordionBase.ItemIndicator>
</AccordionBase.ItemTrigger>
