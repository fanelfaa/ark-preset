<script lang="ts">
  import type { CollapsibleIndicatorProps } from "@ark-ui/svelte/collapsible";
  import { CollapsibleBase } from "./collapsible.base";

  let { ref = $bindable(null), children, ...rest }: CollapsibleIndicatorProps = $props();
</script>

<CollapsibleBase.Indicator bind:ref {...rest}>
  {#if children}
    {@render children()}
  {:else}
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  {/if}
</CollapsibleBase.Indicator>
