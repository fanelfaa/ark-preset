<script setup lang="ts">
import { ref } from "vue";
import {
  Accordion,
  AccordionItem,
  AccordionItemTrigger,
  AccordionItemContent,
} from "@ark-preset/vue";

const value = ref<string[]>([]);
</script>

<template>
  <Accordion v-model="value">
    <AccordionItem value="item-1">
      <AccordionItemTrigger>Controlled Item</AccordionItemTrigger>
      <AccordionItemContent>
        <div class="pb-4 text-sm">Current state: {{ value.join(", ") || "closed" }}</div>
      </AccordionItemContent>
    </AccordionItem>
  </Accordion>
</template>
