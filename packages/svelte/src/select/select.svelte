<script lang="ts" generics="T extends CollectionItem = CollectionItem">
  import { setContext } from "svelte";
  import type { CollectionItem, SelectRootProps } from "@ark-ui/svelte/select";
  import { SelectBase } from "./select.base";
  import { selectSearchableKey, type SelectSearchable } from "./select-context";

  interface Props extends SelectRootProps<T> {
    error?: boolean;
    searchable?: boolean;
    onSearch?: (value: string) => void;
  }

  let {
    ref = $bindable(null),
    value = $bindable(),
    open = $bindable(),
    highlightedValue = $bindable(),
    searchable = false,
    onSearch: onSearchProp,
    onOpenChange: onOpenChangeProp,
    positioning,
    children,
    ...rest
  }: Props = $props();

  let searchValue = $state("");

  function onSearch(next: string) {
    searchValue = next;
    onSearchProp?.(next);
  }

  setContext<SelectSearchable>(selectSearchableKey, {
    get searchable() {
      return searchable;
    },
    get searchValue() {
      return searchValue;
    },
    onSearch,
  });
</script>

<SelectBase.Root
  bind:ref
  bind:value
  bind:open
  bind:highlightedValue
  positioning={{ placement: "bottom", sameWidth: true, ...positioning }}
  onOpenChange={(details) => {
    onOpenChangeProp?.(details);
    if (details.open && searchable) onSearch("");
  }}
  {...rest}
>
  {@render children?.()}
</SelectBase.Root>
