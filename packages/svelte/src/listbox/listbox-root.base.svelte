<script lang="ts" generics="T extends CollectionItem">
  import { setContext } from "svelte";
  import { Listbox, type CollectionItem, type ListboxRootProps } from "@ark-ui/svelte/listbox";
  import type { ClassValue } from "tailwind-variants";
  import { listboxVariants } from "@ark-preset/core";
  import { listboxOrientationKey, type ListboxOrientationGetter } from "./listbox-context";

  let {
    value = $bindable(),
    highlightedValue = $bindable(),
    orientation,
    class: className,
    children,
    ...rest
  }: ListboxRootProps<T> = $props();

  setContext<ListboxOrientationGetter>(listboxOrientationKey, () => orientation);

  const styles = listboxVariants();
</script>

<Listbox.Root
  bind:value
  bind:highlightedValue
  {orientation}
  class={styles.root({ orientation, class: className as ClassValue })}
  {...rest}
>
  {@render children?.()}
</Listbox.Root>
