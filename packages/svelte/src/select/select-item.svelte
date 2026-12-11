<script lang="ts" generics="T extends CollectionItem = CollectionItem">
  import type { CollectionItem, SelectItemProps } from "@ark-ui/svelte/select";
  import { SelectBase } from "./select.base";

  let { ref = $bindable(null), children, ...rest }: SelectItemProps<T> = $props();
</script>

<SelectBase.Item bind:ref {...rest}>
  <SelectBase.ItemText>{@render children?.()}</SelectBase.ItemText>
  <SelectBase.ItemIndicator>
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      class="size-4"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  </SelectBase.ItemIndicator>
</SelectBase.Item>
