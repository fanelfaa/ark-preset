<script lang="ts">
  import { Dialog, type DialogRootProps } from "@ark-ui/svelte/dialog";

  let { open = $bindable(), children, ...rest }: DialogRootProps = $props();
</script>

<Dialog.Root role="alertdialog" bind:open {...rest}>
  {@render children?.()}
</Dialog.Root>
