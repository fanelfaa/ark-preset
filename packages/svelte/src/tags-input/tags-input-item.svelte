<script lang="ts">
  import type { TagsInputItemProps } from "@ark-ui/svelte/tags-input";
  import { TagsInputBase } from "./tags-input.base";

  let { children, ...rest }: TagsInputItemProps = $props();
</script>

<TagsInputBase.Item {...rest}>
  <TagsInputBase.ItemPreview>
    <TagsInputBase.ItemText>{@render children?.()}</TagsInputBase.ItemText>
    <TagsInputBase.ItemDeleteTrigger>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" />
      </svg>
    </TagsInputBase.ItemDeleteTrigger>
  </TagsInputBase.ItemPreview>
  <TagsInputBase.ItemInput />
</TagsInputBase.Item>
