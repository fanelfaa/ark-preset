<script lang="ts">
  import { TagsInput, type TagsInputItemPreviewProps } from "@ark-ui/svelte/tags-input";
  import type { ClassValue } from "tailwind-variants";
  import { tagsInputVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: TagsInputItemPreviewProps = $props();

  const styles = tagsInputVariants();
</script>

<TagsInput.ItemPreview bind:ref class={styles.itemPreview({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</TagsInput.ItemPreview>
