<script lang="ts">
  import { Avatar, type AvatarFallbackProps } from "@ark-ui/svelte/avatar";
  import type { ClassValue } from "tailwind-variants";
  import { avatarVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: AvatarFallbackProps = $props();

  const styles = avatarVariants();
</script>

<Avatar.Fallback bind:ref class={styles.fallback({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Avatar.Fallback>
