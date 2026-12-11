<script lang="ts" generics="T extends CollectionItem = CollectionItem">
  import { Select, type CollectionItem, type SelectRootProviderProps } from "@ark-ui/svelte/select";
  import type { ClassValue } from "tailwind-variants";
  import { selectVariants } from "@ark-preset/core";

  let {
    ref = $bindable(null),
    value,
    class: className,
    children,
    ...rest
  }: SelectRootProviderProps<T> = $props();

  const styles = selectVariants();
</script>

<Select.RootProvider bind:ref {value} class={styles.root({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Select.RootProvider>
