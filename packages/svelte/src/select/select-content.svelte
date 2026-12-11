<script lang="ts">
  import { getContext } from "svelte";
  import type { SelectContentProps } from "@ark-ui/svelte/select";
  import { Portal } from "@ark-ui/svelte/portal";
  import { selectVariants } from "@ark-preset/core";
  import { ScrollArea } from "../scroll-area";
  import { SelectBase } from "./select.base";
  import { selectSearchableKey, type SelectSearchable } from "./select-context";

  let { ref = $bindable(null), children, ...rest }: SelectContentProps = $props();

  const styles = selectVariants();
  const ctx = getContext<SelectSearchable | undefined>(selectSearchableKey);
</script>

<Portal>
  <SelectBase.Positioner>
    <SelectBase.Content bind:ref {...rest}>
      {#if ctx?.searchable}
        <input
          type="text"
          value={ctx.searchValue}
          placeholder="Search..."
          class={styles.searchInput()}
          oninput={(e) => ctx.onSearch(e.currentTarget.value)}
          onpointerdown={(e) => e.stopPropagation()}
        />
      {/if}
      <ScrollArea class="max-h-60" orientation="vertical">
        {@render children?.()}
      </ScrollArea>
    </SelectBase.Content>
  </SelectBase.Positioner>
</Portal>
