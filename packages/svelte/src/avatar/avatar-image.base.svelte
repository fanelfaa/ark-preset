<script lang="ts">
  import { Avatar, type AvatarImageProps } from "@ark-ui/svelte/avatar";
  import type { ClassValue } from "tailwind-variants";
  import { avatarVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: AvatarImageProps = $props();

  const styles = avatarVariants();
</script>

<Avatar.Image bind:ref class={styles.image({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Avatar.Image>
