<script lang="ts">
  import type { FieldInputProps } from "@ark-ui/svelte/field";
  import { InputBase } from "./input.base";

  interface Props extends FieldInputProps {
    label?: string;
    description?: string;
    error?: string;
  }

  let {
    ref = $bindable(null),
    value = $bindable(),
    label,
    description,
    error,
    class: className,
    ...rest
  }: Props = $props();
</script>

<InputBase.Root class={className} invalid={!!error}>
  {#if label}<InputBase.Label>{label}</InputBase.Label>{/if}
  <InputBase.Field bind:ref bind:value error={!!error} {...rest} />
  {#if description && !error}<InputBase.Description>{description}</InputBase.Description>{/if}
  {#if error}<InputBase.ErrorText>{error}</InputBase.ErrorText>{/if}
</InputBase.Root>
