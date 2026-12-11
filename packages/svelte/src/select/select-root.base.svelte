<script lang="ts" generics="T extends CollectionItem = CollectionItem">
  import { Select, type CollectionItem, type SelectRootProps } from "@ark-ui/svelte/select";
  import type { ClassValue } from "tailwind-variants";
  import { selectVariants } from "@ark-preset/core";

  interface Props extends SelectRootProps<T> {
    error?: boolean;
  }

  let {
    ref = $bindable(null),
    value = $bindable(),
    open = $bindable(),
    highlightedValue = $bindable(),
    error = false,
    class: className,
    children,
    ...rest
  }: Props = $props();
</script>

<Select.Root
  bind:ref
  bind:value
  bind:open
  bind:highlightedValue
  class={selectVariants({ error: !!error }).root({ class: className as ClassValue })}
  {...rest}
>
  {@render children?.()}
</Select.Root>
