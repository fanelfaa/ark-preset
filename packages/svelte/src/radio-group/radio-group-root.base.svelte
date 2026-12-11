<script lang="ts">
  import { RadioGroup, type RadioGroupRootProps } from "@ark-ui/svelte/radio-group";
  import type { ClassValue } from "tailwind-variants";
  import { radioGroupVariants } from "@ark-preset/core";

  let {
    ref = $bindable(null),
    value = $bindable(),
    orientation,
    class: className,
    children,
    ...rest
  }: RadioGroupRootProps = $props();

  const styles = radioGroupVariants();
</script>

<RadioGroup.Root
  bind:ref
  bind:value
  {orientation}
  class={styles.root({ orientation, class: className as ClassValue })}
  {...rest}
>
  {@render children?.()}
</RadioGroup.Root>
