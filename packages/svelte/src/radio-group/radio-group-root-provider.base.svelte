<script lang="ts">
  import { RadioGroup, type RadioGroupRootProviderProps } from "@ark-ui/svelte/radio-group";
  import type { ClassValue } from "tailwind-variants";
  import { radioGroupVariants, type RadioGroupVariants } from "@ark-preset/core";

  interface Props extends RadioGroupRootProviderProps {
    orientation?: RadioGroupVariants["orientation"];
  }

  let {
    ref = $bindable(null),
    orientation,
    class: className,
    children,
    ...rest
  }: Props = $props();

  const styles = radioGroupVariants();
</script>

<RadioGroup.RootProvider
  bind:ref
  class={styles.root({ orientation, class: className as ClassValue })}
  {...rest}
>
  {@render children?.()}
</RadioGroup.RootProvider>
