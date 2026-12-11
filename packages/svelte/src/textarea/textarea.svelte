<script lang="ts">
  import type { FieldTextareaProps } from "@ark-ui/svelte/field";
  import { TextareaBase } from "./textarea.base";

  interface Props extends FieldTextareaProps {
    label?: string;
    description?: string;
    error?: string;
  }

  let {
    ref = $bindable(null),
    value = $bindable(),
    class: className,
    label,
    description,
    error,
    ...rest
  }: Props = $props();
</script>

<TextareaBase.Root class={className} invalid={!!error}>
  {#if label}
    <TextareaBase.Label>{label}</TextareaBase.Label>
  {/if}
  <TextareaBase.Field bind:ref bind:value error={!!error} {...rest} />
  {#if description && !error}
    <TextareaBase.Description>{description}</TextareaBase.Description>
  {/if}
  {#if error}
    <TextareaBase.ErrorText>{error}</TextareaBase.ErrorText>
  {/if}
</TextareaBase.Root>
