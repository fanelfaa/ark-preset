<script lang="ts">
  import type { DialogContentProps } from "@ark-ui/svelte/dialog";
  import { Portal } from "@ark-ui/svelte/portal";
  import { DialogBase } from "./dialog.base";

  let { ref = $bindable(null), children, ...rest }: DialogContentProps = $props();
</script>

<Portal>
  <DialogBase.Backdrop />
  <DialogBase.Positioner>
    <DialogBase.Content bind:ref {...rest}>
      {@render children?.()}
      <DialogBase.IconCloseTrigger aria-label="Close">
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
      </DialogBase.IconCloseTrigger>
    </DialogBase.Content>
  </DialogBase.Positioner>
</Portal>
