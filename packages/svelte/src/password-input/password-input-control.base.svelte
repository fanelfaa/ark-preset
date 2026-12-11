<script lang="ts">
  import { PasswordInput, type PasswordInputControlProps } from "@ark-ui/svelte/password-input";
  import type { ClassValue } from "tailwind-variants";
  import { passwordInputVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: PasswordInputControlProps = $props();

  const styles = passwordInputVariants();
</script>

<PasswordInput.Control bind:ref class={styles.control({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</PasswordInput.Control>
