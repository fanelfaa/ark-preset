<script lang="ts">
  import type { DrawerGrabberProps } from "@ark-ui/svelte/drawer";
  import { DrawerBase } from "./drawer.base";

  let { ref = $bindable(null), children, ...rest }: DrawerGrabberProps = $props();
</script>

<DrawerBase.Grabber bind:ref {...rest}>
  {#if children}
    {@render children()}
  {:else}
    <DrawerBase.GrabberIndicator />
  {/if}
</DrawerBase.Grabber>
