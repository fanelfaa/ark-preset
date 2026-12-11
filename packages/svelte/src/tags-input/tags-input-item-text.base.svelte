<script lang="ts">
  import { TagsInput, type TagsInputItemTextProps } from "@ark-ui/svelte/tags-input";
  import type { ClassValue } from "tailwind-variants";
  import { tagsInputVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: TagsInputItemTextProps = $props();

  const styles = tagsInputVariants();
</script>

<TagsInput.ItemText bind:ref class={styles.itemText({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</TagsInput.ItemText>
