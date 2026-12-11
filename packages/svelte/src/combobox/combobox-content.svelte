<script lang="ts">
  import type { ComboboxContentProps } from "@ark-ui/svelte/combobox";
  import { Portal } from "@ark-ui/svelte/portal";
  import { ScrollArea } from "../scroll-area";
  import { ComboboxBase } from "./combobox.base";

  let { ref = $bindable(null), children, ...rest }: ComboboxContentProps = $props();
</script>

<Portal>
  <ComboboxBase.Positioner>
    <ComboboxBase.Content bind:ref {...rest}>
      <ComboboxBase.List>
        <ScrollArea class="max-h-60" orientation="vertical">
          {@render children?.()}
        </ScrollArea>
      </ComboboxBase.List>
    </ComboboxBase.Content>
  </ComboboxBase.Positioner>
</Portal>
