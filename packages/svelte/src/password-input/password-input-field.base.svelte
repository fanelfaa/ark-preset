<script lang="ts">
  import { PasswordInput, type PasswordInputInputProps } from "@ark-ui/svelte/password-input";
  import type { ClassValue } from "tailwind-variants";
  import { passwordInputVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: PasswordInputInputProps = $props();

  const styles = passwordInputVariants();
</script>

<PasswordInput.Input bind:ref class={styles.input({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</PasswordInput.Input>
