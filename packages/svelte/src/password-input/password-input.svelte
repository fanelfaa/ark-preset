<script lang="ts">
  import type { HTMLProps } from "@ark-ui/svelte";
  import type { PasswordInputRootProps } from "@ark-ui/svelte/password-input";
  import { PasswordInputBase } from "./password-input.base";
  import PasswordInputControl from "./password-input-control.svelte";

  type InputKey = "placeholder" | "type" | "form" | "value" | "oninput" | "onchange" | "onblur";

  interface Props extends Omit<PasswordInputRootProps, InputKey>, Pick<HTMLProps<"input">, InputKey> {
    label?: string;
    error?: boolean;
  }

  let {
    ref = $bindable(null),
    visible = $bindable(),
    label,
    error,
    children,
    placeholder,
    type,
    form,
    value,
    oninput,
    onchange,
    onblur,
    ...rest
  }: Props = $props();
</script>

<PasswordInputBase.Root bind:ref bind:visible {...rest}>
  {#if label}
    <PasswordInputBase.Label {error}>{label}</PasswordInputBase.Label>
  {/if}
  <PasswordInputControl {placeholder} {type} {form} {value} {oninput} {onchange} {onblur} />
</PasswordInputBase.Root>
