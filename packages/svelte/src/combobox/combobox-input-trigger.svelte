<script lang="ts">
  import type { ComboboxInputProps } from "@ark-ui/svelte/combobox";
  import { ComboboxBase } from "./combobox.base";

  interface Props extends ComboboxInputProps {
    clearable?: boolean;
  }

  let { ref = $bindable(null), clearable = false, class: className, ...rest }: Props = $props();
</script>

<ComboboxBase.Control class={className}>
  <ComboboxBase.Input bind:ref {...rest} />
  {#if clearable}
    <ComboboxBase.ClearTrigger>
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
    </ComboboxBase.ClearTrigger>
  {/if}
  <ComboboxBase.Trigger>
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
  </ComboboxBase.Trigger>
</ComboboxBase.Control>
