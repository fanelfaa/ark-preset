<script lang="ts">
  import { PasswordInput, type PasswordInputIndicatorProps } from "@ark-ui/svelte/password-input";
  import type { ClassValue } from "tailwind-variants";
  import { passwordInputVariants } from "@ark-preset/core";

  let {
    ref = $bindable(null),
    class: className,
    children,
    fallback,
    ...rest
  }: PasswordInputIndicatorProps = $props();

  const styles = passwordInputVariants();
</script>

<PasswordInput.Indicator
  bind:ref
  class={styles.indicator({ class: className as ClassValue })}
  {fallback}
  {...rest}
>
  {@render children?.()}
</PasswordInput.Indicator>
