<script lang="ts">
  import type { PasswordInputRootProviderProps } from "@ark-ui/svelte/password-input";
  import { PasswordInputBase } from "./password-input.base";
  import PasswordInputControl from "./password-input-control.svelte";

  interface Props extends PasswordInputRootProviderProps {
    label?: string;
    error?: boolean;
    placeholder?: string;
  }

  let { ref = $bindable(null), value, label, error = false, placeholder, children, ...rest }: Props = $props();
</script>

<PasswordInputBase.RootProvider bind:ref {value} {...rest}>
  {#if label}
    <PasswordInputBase.Label {error}>{label}</PasswordInputBase.Label>
  {/if}
  <PasswordInputControl {placeholder} />
</PasswordInputBase.RootProvider>
