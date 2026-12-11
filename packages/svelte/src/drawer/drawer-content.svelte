<script lang="ts">
  import type { DrawerContentProps } from "@ark-ui/svelte/drawer";
  import { Portal } from "@ark-ui/svelte/portal";
  import { DrawerBase } from "./drawer.base";

  let { ref = $bindable(null), children, ...rest }: DrawerContentProps = $props();
</script>

<Portal>
  <DrawerBase.Backdrop />
  <DrawerBase.Positioner>
    <DrawerBase.Content bind:ref {...rest}>
      {@render children?.()}
      <DrawerBase.CloseTrigger aria-label="Close">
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
      </DrawerBase.CloseTrigger>
    </DrawerBase.Content>
  </DrawerBase.Positioner>
</Portal>
