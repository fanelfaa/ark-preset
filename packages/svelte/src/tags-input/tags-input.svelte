<script lang="ts">
  import type { TagsInputRootProps } from "@ark-ui/svelte/tags-input";
  import { TagsInputBase } from "./tags-input.base";
  import TagsInputItem from "./tags-input-item.svelte";

  interface Props extends TagsInputRootProps {
    label?: string;
  }

  let { ref = $bindable(null), value = $bindable(), inputValue = $bindable(), label, children, ...rest }: Props = $props();
</script>

<TagsInputBase.Root bind:ref bind:value bind:inputValue {...rest}>
  <TagsInputBase.Context>
    {#snippet render(api)}
      {#if label}
        <TagsInputBase.Label>{label}</TagsInputBase.Label>
      {/if}
      {@render children?.()}
      <TagsInputBase.Control>
        {#each api().value as tag, index (`${index}-${tag}`)}
          <TagsInputItem {index} value={tag}>{tag}</TagsInputItem>
        {/each}
        <TagsInputBase.Input />
      </TagsInputBase.Control>
    {/snippet}
  </TagsInputBase.Context>
  <TagsInputBase.HiddenInput />
</TagsInputBase.Root>
