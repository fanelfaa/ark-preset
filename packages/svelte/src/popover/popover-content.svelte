<script lang="ts">
  import type { PopoverContentProps } from "@ark-ui/svelte/popover";
  import { Portal } from "@ark-ui/svelte/portal";
  import { PopoverBase } from "./popover.base";

  let { ref = $bindable(null), children, ...rest }: PopoverContentProps = $props();
</script>

<Portal>
  <PopoverBase.Positioner>
    <PopoverBase.Content bind:ref {...rest}>
      <PopoverBase.Arrow />
      {@render children?.()}
      <PopoverBase.CloseTrigger aria-label="Close">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          class="size-4"
        >
          <path d="M18 6L6 18" />
          <path d="M6 6l12 12" />
        </svg>
      </PopoverBase.CloseTrigger>
    </PopoverBase.Content>
  </PopoverBase.Positioner>
</Portal>
