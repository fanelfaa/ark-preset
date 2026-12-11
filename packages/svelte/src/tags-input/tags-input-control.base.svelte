<script lang="ts">
  import { TagsInput, type TagsInputControlProps } from "@ark-ui/svelte/tags-input";
  import type { ClassValue } from "tailwind-variants";
  import { tagsInputVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: TagsInputControlProps = $props();

  const styles = tagsInputVariants();
</script>

<TagsInput.Control bind:ref class={styles.control({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</TagsInput.Control>
