<script lang="ts">
  import { PasswordInput, type PasswordInputVisibilityTriggerProps } from "@ark-ui/svelte/password-input";
  import type { ClassValue } from "tailwind-variants";
  import { passwordInputVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: PasswordInputVisibilityTriggerProps = $props();

  const styles = passwordInputVariants();
</script>

<PasswordInput.VisibilityTrigger bind:ref class={styles.visibilityTrigger({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</PasswordInput.VisibilityTrigger>
