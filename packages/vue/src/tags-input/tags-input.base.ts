import { TagsInputContext, TagsInputHiddenInput } from "@ark-ui/vue/tags-input";
import TagsInputRoot from "./tags-input-root.base.vue";
import TagsInputRootProvider from "./tags-input-root-provider.base.vue";
import TagsInputLabel from "./tags-input-label.base.vue";
import TagsInputControl from "./tags-input-control.base.vue";
import TagsInputInput from "./tags-input-input.base.vue";
import TagsInputClearTrigger from "./tags-input-clear-trigger.base.vue";
import TagsInputItem from "./tags-input-item.base.vue";
import TagsInputItemPreview from "./tags-input-item-preview.base.vue";
import TagsInputItemText from "./tags-input-item-text.base.vue";
import TagsInputItemInput from "./tags-input-item-input.base.vue";
import TagsInputItemDeleteTrigger from "./tags-input-item-delete-trigger.base.vue";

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
  Context: TagsInputContext,
  HiddenInput: TagsInputHiddenInput,
};
