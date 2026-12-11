<script lang="ts">
  import { PasswordInput, type PasswordInputRootProviderProps } from "@ark-ui/svelte/password-input";
  import type { ClassValue } from "tailwind-variants";
  import { passwordInputVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: PasswordInputRootProviderProps = $props();

  const styles = passwordInputVariants();
</script>

<PasswordInput.RootProvider bind:ref class={styles.root({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</PasswordInput.RootProvider>
