<script lang="ts">
  import { TagsInput, type TagsInputLabelProps } from "@ark-ui/svelte/tags-input";
  import type { ClassValue } from "tailwind-variants";
  import { tagsInputVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: TagsInputLabelProps = $props();

  const styles = tagsInputVariants();
</script>

<TagsInput.Label bind:ref class={styles.label({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</TagsInput.Label>
