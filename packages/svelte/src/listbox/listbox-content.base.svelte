<script lang="ts">
  import { getContext } from "svelte";
  import { Listbox, type ListboxContentProps } from "@ark-ui/svelte/listbox";
  import type { ClassValue } from "tailwind-variants";
  import { listboxVariants, type ListboxVariants } from "@ark-preset/core";
  import { listboxOrientationKey, type ListboxOrientationGetter } from "./listbox-context";

  interface Props extends ListboxContentProps {
    orientation?: ListboxVariants["orientation"];
  }

  let { ref = $bindable(null), orientation, class: className, children, ...rest }: Props = $props();

  const ctxOrientation = getContext<ListboxOrientationGetter | undefined>(listboxOrientationKey);
  const styles = listboxVariants();
</script>

<Listbox.Content
  bind:ref
  class={styles.content({
    orientation: orientation ?? ctxOrientation?.(),
    class: className as ClassValue,
  })}
  {...rest}
>
  {@render children?.()}
</Listbox.Content>
