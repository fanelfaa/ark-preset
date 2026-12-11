<script lang="ts">
  import { getContext } from "svelte";
  import { Listbox, type ListboxItemProps } from "@ark-ui/svelte/listbox";
  import type { ClassValue } from "tailwind-variants";
  import { listboxVariants, type ListboxVariants } from "@ark-preset/core";
  import { listboxOrientationKey, type ListboxOrientationGetter } from "./listbox-context";

  interface Props extends ListboxItemProps {
    orientation?: ListboxVariants["orientation"];
  }

  let { ref = $bindable(null), orientation, class: className, children, ...rest }: Props = $props();

  const ctxOrientation = getContext<ListboxOrientationGetter | undefined>(listboxOrientationKey);
  const styles = listboxVariants();
</script>

<Listbox.Item
  bind:ref
  class={styles.item({
    orientation: orientation ?? ctxOrientation?.(),
    class: className as ClassValue,
  })}
  {...rest}
>
  {@render children?.()}
</Listbox.Item>
