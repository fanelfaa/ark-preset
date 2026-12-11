<script lang="ts">
  import { Avatar, type AvatarRootProviderProps } from "@ark-ui/svelte/avatar";
  import type { ClassValue } from "tailwind-variants";
  import { avatarVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: AvatarRootProviderProps = $props();

  const styles = avatarVariants();
</script>

<Avatar.RootProvider bind:ref class={styles.root({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Avatar.RootProvider>
