<script lang="ts">
  import { useAccordion } from "@ark-ui/svelte/accordion";
  import {
    AccordionBase,
    AccordionItem,
    AccordionItemTrigger,
    AccordionItemContent,
  } from "@ark-preset/svelte";

  const id = $props.id();

  const accordion = useAccordion({ id, multiple: true, defaultValue: ["item-1"] });
</script>

<div class="space-y-4">
  <output class="block text-sm text-muted-foreground">
    Value: {JSON.stringify(accordion().value)}
  </output>

  <AccordionBase.RootProvider value={accordion}>
    <AccordionItem value="item-1">
      <AccordionItemTrigger>What is this demo showing?</AccordionItemTrigger>
      <AccordionItemContent>
        <div class="pb-4 text-sm text-foreground">
          The accordion state is managed externally via <code>useAccordion</code>. The
          <code>output</code> element above reads <code>accordion().value</code> outside the
          accordion tree.
        </div>
      </AccordionItemContent>
    </AccordionItem>
    <AccordionItem value="item-2">
      <AccordionItemTrigger>Why use RootProvider?</AccordionItemTrigger>
      <AccordionItemContent>
        <div class="pb-4 text-sm text-foreground">
          It gives you access to the accordion context anywhere — not just inside children of the
          root. Useful for external controls, toolbars, or custom UI.
        </div>
      </AccordionItemContent>
    </AccordionItem>
  </AccordionBase.RootProvider>
</div>
