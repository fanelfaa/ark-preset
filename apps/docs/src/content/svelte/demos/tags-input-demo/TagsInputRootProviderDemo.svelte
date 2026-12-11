<script lang="ts">
  import { TagsInputBase } from "@ark-preset/svelte";
  import { useTagsInput } from "@ark-ui/svelte/tags-input";

  const id = $props.id();

  const tagsInput = useTagsInput({ id, defaultValue: ["Svelte", "Solid"] });
</script>

<div class="space-y-6">
  <div>
    <p class="text-sm text-muted-foreground mb-2">Tags: {tagsInput().value.join(", ")}</p>
    <TagsInputBase.RootProvider value={tagsInput}>
      <TagsInputBase.Label>Frameworks</TagsInputBase.Label>
      <TagsInputBase.Control>
        {#each tagsInput().value as value, index (`${index}-${value}`)}
          <TagsInputBase.Item {index} {value}>
            <TagsInputBase.ItemPreview>
              <TagsInputBase.ItemText>{value}</TagsInputBase.ItemText>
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
        {/each}
        <TagsInputBase.Input placeholder="Add a tag..." />
        <TagsInputBase.ClearTrigger>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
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
        </TagsInputBase.ClearTrigger>
      </TagsInputBase.Control>
      <TagsInputBase.HiddenInput />
    </TagsInputBase.RootProvider>
  </div>
</div>
