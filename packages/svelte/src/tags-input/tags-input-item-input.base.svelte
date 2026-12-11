<script lang="ts">
  import { TagsInput, type TagsInputItemInputProps } from "@ark-ui/svelte/tags-input";
  import type { ClassValue } from "tailwind-variants";
  import { tagsInputVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: TagsInputItemInputProps = $props();

  const styles = tagsInputVariants();
</script>

<TagsInput.ItemInput bind:ref class={styles.itemInput({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</TagsInput.ItemInput>
