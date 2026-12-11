<script lang="ts">
  import {
    Popover,
    PopoverTrigger,
    PopoverContent,
    PopoverTitle,
    PopoverDescription,
  } from "../../src/popover";

  let { defaultOpen }: { defaultOpen?: boolean } = $props();
</script>

<Popover {defaultOpen}>
  <PopoverTrigger>Open</PopoverTrigger>
  <PopoverContent>
    <PopoverTitle>Title</PopoverTitle>
    <PopoverDescription>Description</PopoverDescription>
  </PopoverContent>
</Popover>
