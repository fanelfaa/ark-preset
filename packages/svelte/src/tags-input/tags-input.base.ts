import { TagsInput } from "@ark-ui/svelte/tags-input";
import TagsInputRoot from "./tags-input-root.base.svelte";
import TagsInputRootProvider from "./tags-input-root-provider.base.svelte";
import TagsInputLabel from "./tags-input-label.base.svelte";
import TagsInputControl from "./tags-input-control.base.svelte";
import TagsInputInput from "./tags-input-input.base.svelte";
import TagsInputClearTrigger from "./tags-input-clear-trigger.base.svelte";
import TagsInputItem from "./tags-input-item.base.svelte";
import TagsInputItemPreview from "./tags-input-item-preview.base.svelte";
import TagsInputItemText from "./tags-input-item-text.base.svelte";
import TagsInputItemInput from "./tags-input-item-input.base.svelte";
import TagsInputItemDeleteTrigger from "./tags-input-item-delete-trigger.base.svelte";

export const TagsInputBase = {
  Root: TagsInputRoot,
  RootProvider: TagsInputRootProvider,
  Label: TagsInputLabel,
  Control: TagsInputControl,
  Input: TagsInputInput,
  ClearTrigger: TagsInputClearTrigger,
  Item: TagsInputItem,
  ItemPreview: TagsInputItemPreview,
  ItemText: TagsInputItemText,
  ItemInput: TagsInputItemInput,
  ItemDeleteTrigger: TagsInputItemDeleteTrigger,
  Context: TagsInput.Context,
  HiddenInput: TagsInput.HiddenInput,
};
