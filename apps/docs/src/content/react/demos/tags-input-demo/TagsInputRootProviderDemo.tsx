/** @jsxImportSource react */
import { TagsInputBase } from "@ark-preset/react";
import { useTagsInput } from "@ark-ui/react/tags-input";

const icon = (size: number) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

export default function TagsInputRootProviderDemo() {
  const tagsInput = useTagsInput({ defaultValue: ["React", "Solid"] });
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-muted-foreground mb-2">Tags: {tagsInput.value.join(", ")}</p>
        <TagsInputBase.RootProvider value={tagsInput}>
          <TagsInputBase.Label>Frameworks</TagsInputBase.Label>
          <TagsInputBase.Control>
            {tagsInput.value.map((value, index) => (
              <TagsInputBase.Item key={`${index}-${value}`} index={index} value={value}>
                <TagsInputBase.ItemPreview>
                  <TagsInputBase.ItemText>{value}</TagsInputBase.ItemText>
                  <TagsInputBase.ItemDeleteTrigger>{icon(14)}</TagsInputBase.ItemDeleteTrigger>
                </TagsInputBase.ItemPreview>
                <TagsInputBase.ItemInput />
              </TagsInputBase.Item>
            ))}
            <TagsInputBase.Input placeholder="Add a tag..." />
            <TagsInputBase.ClearTrigger>{icon(16)}</TagsInputBase.ClearTrigger>
          </TagsInputBase.Control>
          <TagsInputBase.HiddenInput />
        </TagsInputBase.RootProvider>
      </div>
    </div>
  );
}
