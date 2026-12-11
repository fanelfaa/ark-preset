<script lang="ts" generics="T extends CollectionItem">
  import type { CollectionItem, ListboxRootProps } from "@ark-ui/svelte/listbox";
  import { ListboxBase } from "./listbox.base";

  let {
    value = $bindable(),
    highlightedValue = $bindable(),
    children,
    ...rest
  }: ListboxRootProps<T> = $props();
</script>

<ListboxBase.Root bind:value bind:highlightedValue {...rest}>
  <ListboxBase.Content>{@render children?.()}</ListboxBase.Content>
</ListboxBase.Root>
