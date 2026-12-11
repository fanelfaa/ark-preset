<script lang="ts">
  import { TagsInput, type TagsInputInputProps } from "@ark-ui/svelte/tags-input";
  import type { ClassValue } from "tailwind-variants";
  import { tagsInputVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: TagsInputInputProps = $props();

  const styles = tagsInputVariants();
</script>

<TagsInput.Input bind:ref class={styles.input({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</TagsInput.Input>
