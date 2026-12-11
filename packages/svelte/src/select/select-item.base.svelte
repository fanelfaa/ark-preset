<script lang="ts" generics="T extends CollectionItem = CollectionItem">
  import { Select, type CollectionItem, type SelectItemProps } from "@ark-ui/svelte/select";
  import type { ClassValue } from "tailwind-variants";
  import { selectVariants } from "@ark-preset/core";

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...rest
  }: SelectItemProps<T> = $props();

  const styles = selectVariants();
</script>

<Select.Item bind:ref class={styles.item({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Select.Item>
