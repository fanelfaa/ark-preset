<script lang="ts">
  import { Avatar, type AvatarRootProps } from "@ark-ui/svelte/avatar";
  import type { ClassValue } from "tailwind-variants";
  import { avatarVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: AvatarRootProps = $props();

  const styles = avatarVariants();
</script>

<Avatar.Root bind:ref class={styles.root({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Avatar.Root>
