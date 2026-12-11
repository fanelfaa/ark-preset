<script lang="ts">
  import type { DialogContentProps } from "@ark-ui/svelte/dialog";
  import { Portal } from "@ark-ui/svelte/portal";
  import { AlertDialogBase } from "./alert-dialog.base";

  let { ref = $bindable(null), children, ...rest }: DialogContentProps = $props();
</script>

<Portal>
  <AlertDialogBase.Backdrop />
  <AlertDialogBase.Positioner>
    <AlertDialogBase.Content bind:ref {...rest}>
      {@render children?.()}
    </AlertDialogBase.Content>
  </AlertDialogBase.Positioner>
</Portal>
