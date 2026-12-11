<script lang="ts">
  import { setContext } from "svelte";
  import { TagsInput, type TagsInputRootProps } from "@ark-ui/svelte/tags-input";
  import type { ClassValue } from "tailwind-variants";
  import { tagsInputVariants } from "@ark-preset/core";
  import { tagsInputDisabledKey } from "./tags-input-context";

  let {
    ref = $bindable(null),
    value = $bindable(),
    inputValue = $bindable(),
    class: className,
    children,
    ...rest
  }: TagsInputRootProps = $props();

  setContext(tagsInputDisabledKey, () => rest.disabled);

  const styles = tagsInputVariants();
</script>

<TagsInput.Root bind:ref bind:value bind:inputValue class={styles.root({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</TagsInput.Root>
