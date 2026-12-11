<script lang="ts">
  import { PasswordInput, type PasswordInputLabelProps } from "@ark-ui/svelte/password-input";
  import type { ClassValue } from "tailwind-variants";
  import { labelVariants } from "@ark-preset/core";

  interface Props extends PasswordInputLabelProps {
    error?: boolean;
  }

  let { ref = $bindable(null), error, class: className, children, ...rest }: Props = $props();
</script>

<PasswordInput.Label bind:ref class={labelVariants({ error, class: className as ClassValue })} {...rest}>
  {@render children?.()}
</PasswordInput.Label>
