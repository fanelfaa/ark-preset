<script lang="ts">
  import { PasswordInput, type PasswordInputRootProps } from "@ark-ui/svelte/password-input";
  import type { ClassValue } from "tailwind-variants";
  import { passwordInputVariants } from "@ark-preset/core";

  let { ref = $bindable(null), visible = $bindable(), class: className, children, ...rest }: PasswordInputRootProps = $props();

  const styles = passwordInputVariants();
</script>

<PasswordInput.Root bind:ref bind:visible class={styles.root({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</PasswordInput.Root>
