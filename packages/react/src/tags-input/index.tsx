"use client";

import { TagsInput as ArkTagsInput } from "@ark-ui/react/tags-input";
import type { TagsInputVariants } from "@ark-preset/core";
import { TagsInput as TagsInputBase } from "./tags-input.base";

const DeleteIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="14"
    height="14"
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

function TagsInputItem({ children, ...props }: ArkTagsInput.ItemProps & TagsInputVariants) {
  return (
    <TagsInputBase.Item {...props}>
      <TagsInputBase.ItemPreview>
        <TagsInputBase.ItemText>{children}</TagsInputBase.ItemText>
        <TagsInputBase.ItemDeleteTrigger>
          <DeleteIcon />
        </TagsInputBase.ItemDeleteTrigger>
      </TagsInputBase.ItemPreview>
      <TagsInputBase.ItemInput />
    </TagsInputBase.Item>
  );
}

type TagsInputProps = ArkTagsInput.RootProps & {
  label?: string;
};

function TagsInput({ className, children, disabled, label, ...props }: TagsInputProps) {
  return (
    <TagsInputBase.Root className={className} disabled={disabled} {...props}>
      <TagsInputBase.Context>
        {(api) => (
          <>
            {label && <TagsInputBase.Label>{label}</TagsInputBase.Label>}
            {children}
            <TagsInputBase.Control>
              {api.value.map((value, index) => (
                <TagsInputItem key={`${index}-${value}`} index={index} value={value}>
                  {value}
                </TagsInputItem>
              ))}
              <TagsInputBase.Input />
            </TagsInputBase.Control>
          </>
        )}
      </TagsInputBase.Context>
      <TagsInputBase.HiddenInput />
    </TagsInputBase.Root>
  );
}

export { TagsInput, TagsInputItem, TagsInputBase };

export { tagsInputVariants, type TagsInputVariants } from "@ark-preset/core";
