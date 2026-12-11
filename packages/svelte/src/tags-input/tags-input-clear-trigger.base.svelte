<script lang="ts">
  import { TagsInput, type TagsInputClearTriggerProps } from "@ark-ui/svelte/tags-input";
  import type { ClassValue } from "tailwind-variants";
  import { tagsInputVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: TagsInputClearTriggerProps = $props();

  const styles = tagsInputVariants();
</script>

<TagsInput.ClearTrigger bind:ref class={styles.clearTrigger({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</TagsInput.ClearTrigger>
