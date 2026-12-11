<script lang="ts">
  import { TagsInput, type TagsInputItemDeleteTriggerProps } from "@ark-ui/svelte/tags-input";
  import type { ClassValue } from "tailwind-variants";
  import { tagsInputVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: TagsInputItemDeleteTriggerProps = $props();

  const styles = tagsInputVariants();
</script>

<TagsInput.ItemDeleteTrigger bind:ref class={styles.itemDeleteTrigger({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</TagsInput.ItemDeleteTrigger>
