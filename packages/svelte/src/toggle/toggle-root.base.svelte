<script lang="ts">
  import { Toggle, type ToggleRootProps } from "@ark-ui/svelte/toggle";
  import type { ClassValue } from "tailwind-variants";
  import { toggleVariants, type ToggleVariants } from "@ark-preset/core";

  interface Props extends ToggleRootProps {
    size?: ToggleVariants["size"];
  }

  let {
    ref = $bindable(null),
    pressed = $bindable(),
    size,
    class: className,
    children,
    ...rest
  }: Props = $props();

  const styles = toggleVariants();
</script>

<Toggle.Root
  bind:ref
  bind:pressed
  class={styles.root({ size, class: className as ClassValue })}
  {...rest}
>
  {@render children?.()}
</Toggle.Root>
