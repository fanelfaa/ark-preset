<script lang="ts">
  import type { SelectTriggerProps } from "@ark-ui/svelte/select";
  import { SelectBase } from "./select.base";

  interface Props extends SelectTriggerProps {
    placeholder?: string;
    clearable?: boolean;
  }

  let {
    ref = $bindable(null),
    placeholder = "Select...",
    clearable = false,
    class: className,
    ...rest
  }: Props = $props();
</script>

<SelectBase.Control class={className}>
  <SelectBase.Trigger bind:ref {...rest}>
    <SelectBase.ValueText {placeholder} />
    <SelectBase.Indicator>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="size-4"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </SelectBase.Indicator>
  </SelectBase.Trigger>
  {#if clearable}
    <SelectBase.ClearTrigger class="absolute right-13">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="size-4"
      >
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" />
      </svg>
    </SelectBase.ClearTrigger>
  {/if}
</SelectBase.Control>
