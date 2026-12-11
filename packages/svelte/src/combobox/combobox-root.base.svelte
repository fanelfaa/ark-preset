<script lang="ts" generics="T extends CollectionItem">
  import { Combobox, type CollectionItem, type ComboboxRootProps } from "@ark-ui/svelte/combobox";
  import type { ClassValue } from "tailwind-variants";
  import { comboboxVariants } from "@ark-preset/core";

  interface Props extends ComboboxRootProps<T> {
    error?: boolean;
  }

  let {
    ref = $bindable(null),
    open = $bindable(),
    value = $bindable(),
    inputValue = $bindable(),
    highlightedValue = $bindable(),
    error = false,
    class: className,
    children,
    ...rest
  }: Props = $props();

  const styles = comboboxVariants();
</script>

<Combobox.Root
  bind:ref
  bind:open
  bind:value
  bind:inputValue
  bind:highlightedValue
  data-error={error ? "" : undefined}
  class={styles.root({ class: className as ClassValue })}
  {...rest}
>
  {@render children?.()}
</Combobox.Root>
