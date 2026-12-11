<script lang="ts">
  import { getContext } from "svelte";
  import { TagsInput, type TagsInputItemProps } from "@ark-ui/svelte/tags-input";
  import type { ClassValue } from "tailwind-variants";
  import { tagsInputVariants } from "@ark-preset/core";
  import { tagsInputDisabledKey } from "./tags-input-context";

  let {
    ref = $bindable(null),
    class: className,
    disabled,
    children,
    ...rest
  }: TagsInputItemProps = $props();

  const rootDisabled = getContext<(() => boolean | undefined) | undefined>(tagsInputDisabledKey);

  const styles = tagsInputVariants();
</script>

<TagsInput.Item
  bind:ref
  class={styles.item({ class: className as ClassValue })}
  disabled={disabled ?? rootDisabled?.()}
  {...rest}
>
  {@render children?.()}
</TagsInput.Item>
