<script lang="ts">
  import { TagsInput, type TagsInputRootProviderProps } from "@ark-ui/svelte/tags-input";
  import type { ClassValue } from "tailwind-variants";
  import { tagsInputVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: TagsInputRootProviderProps = $props();

  const styles = tagsInputVariants();
</script>

<TagsInput.RootProvider bind:ref class={styles.root({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</TagsInput.RootProvider>
