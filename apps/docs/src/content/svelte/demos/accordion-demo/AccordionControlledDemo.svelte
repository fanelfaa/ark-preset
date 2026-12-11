<script lang="ts">
  import {
    Accordion,
    AccordionItem,
    AccordionItemTrigger,
    AccordionItemContent,
  } from "@ark-preset/svelte";

  let value = $state<string[]>([]);
</script>

<Accordion bind:value>
  <AccordionItem value="item-1">
    <AccordionItemTrigger>Controlled Item</AccordionItemTrigger>
    <AccordionItemContent>
      <div class="pb-4 text-sm">Current state: {value.join(", ") || "closed"}</div>
    </AccordionItemContent>
  </AccordionItem>
</Accordion>
