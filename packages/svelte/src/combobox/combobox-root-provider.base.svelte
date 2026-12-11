<script lang="ts" generics="T extends CollectionItem">
  import { Combobox, type CollectionItem, type ComboboxRootProviderProps } from "@ark-ui/svelte/combobox";
  import type { ClassValue } from "tailwind-variants";
  import { comboboxVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ComboboxRootProviderProps<T> = $props();

  const styles = comboboxVariants();
</script>

<Combobox.RootProvider bind:ref class={styles.root({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Combobox.RootProvider>
