<script lang="ts" generics="T extends CollectionItem">
  import { setContext } from "svelte";
  import {
    Listbox,
    type CollectionItem,
    type ListboxRootProviderProps,
  } from "@ark-ui/svelte/listbox";
  import type { ClassValue } from "tailwind-variants";
  import { listboxVariants, type ListboxVariants } from "@ark-preset/core";
  import { listboxOrientationKey, type ListboxOrientationGetter } from "./listbox-context";

  let {
    orientation,
    class: className,
    children,
    ...rest
  }: ListboxRootProviderProps<T> & {
    orientation?: ListboxVariants["orientation"];
  } = $props();

  setContext<ListboxOrientationGetter>(listboxOrientationKey, () => orientation);

  const styles = listboxVariants();
</script>

<Listbox.RootProvider
  class={styles.root({ orientation, class: className as ClassValue })}
  {...rest}
>
  {@render children?.()}
</Listbox.RootProvider>
