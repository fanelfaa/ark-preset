<script lang="ts">
  import { Accordion, AccordionItem, AccordionItemTrigger, AccordionItemContent } from "../../src/accordion";

  let { defaultValue }: { defaultValue?: string[] } = $props();
</script>

<Accordion {defaultValue}>
  <AccordionItem value="item-1">
    <AccordionItemTrigger>Section 1</AccordionItemTrigger>
    <AccordionItemContent>Content 1</AccordionItemContent>
  </AccordionItem>
  <AccordionItem value="item-2">
    <AccordionItemTrigger>Section 2</AccordionItemTrigger>
    <AccordionItemContent>Content 2</AccordionItemContent>
  </AccordionItem>
</Accordion>
