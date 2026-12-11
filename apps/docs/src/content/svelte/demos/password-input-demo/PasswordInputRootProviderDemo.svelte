<script lang="ts">
  import { usePasswordInput } from "@ark-ui/svelte/password-input";
  import { Button, PasswordInputRootProvider } from "@ark-preset/svelte";

  const id = $props.id();

  const passwordInput = usePasswordInput({ id });
</script>

<div class="space-y-4">
  <Button onclick={() => passwordInput().toggleVisible()}>Toggle</Button>

  <PasswordInputRootProvider value={passwordInput} placeholder="Enter your password" />
</div>
