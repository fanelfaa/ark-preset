"use client";

import { TagsInput as ArkTagsInput } from "@ark-ui/react/tags-input";
import { createContext, useContext } from "react";
import { tagsInputVariants } from "@ark-preset/core";

type TagsInputVariantContextValue = {
  disabled?: boolean;
};

const TagsInputVariantContext = createContext<TagsInputVariantContextValue | undefined>(undefined);

const useTagsInputVariant = () => useContext(TagsInputVariantContext);

const styles = tagsInputVariants();

function Root({ className, disabled, ...props }: ArkTagsInput.RootProps) {
  return (
    <TagsInputVariantContext.Provider value={{ disabled }}>
      <ArkTagsInput.Root className={styles.root({ className })} disabled={disabled} {...props} />
    </TagsInputVariantContext.Provider>
  );
}

function RootProvider({ className, ...props }: ArkTagsInput.RootProviderProps) {
  return (
    <TagsInputVariantContext.Provider value={{}}>
      <ArkTagsInput.RootProvider className={styles.root({ className })} {...props} />
    </TagsInputVariantContext.Provider>
  );
}

function Label({ className, ...props }: ArkTagsInput.LabelProps) {
  return <ArkTagsInput.Label className={styles.label({ className })} {...props} />;
}

function Control({ className, ...props }: ArkTagsInput.ControlProps) {
  return <ArkTagsInput.Control className={styles.control({ className })} {...props} />;
}

function Input({ className, ...props }: ArkTagsInput.InputProps) {
  return <ArkTagsInput.Input className={styles.input({ className })} {...props} />;
}

function ClearTrigger({ className, ...props }: ArkTagsInput.ClearTriggerProps) {
  return <ArkTagsInput.ClearTrigger className={styles.clearTrigger({ className })} {...props} />;
}

function Item({ className, disabled, ...props }: ArkTagsInput.ItemProps) {
  const ctx = useTagsInputVariant();
  return (
    <ArkTagsInput.Item
      className={styles.item({ className })}
      disabled={disabled ?? ctx?.disabled}
      {...props}
    />
  );
}

function ItemPreview({ className, ...props }: ArkTagsInput.ItemPreviewProps) {
  return <ArkTagsInput.ItemPreview className={styles.itemPreview({ className })} {...props} />;
}

function ItemText({ className, ...props }: ArkTagsInput.ItemTextProps) {
  return <ArkTagsInput.ItemText className={styles.itemText({ className })} {...props} />;
}

function ItemInput({ className, ...props }: ArkTagsInput.ItemInputProps) {
  return <ArkTagsInput.ItemInput className={styles.itemInput({ className })} {...props} />;
}

function ItemDeleteTrigger({ className, ...props }: ArkTagsInput.ItemDeleteTriggerProps) {
  return (
    <ArkTagsInput.ItemDeleteTrigger
      className={styles.itemDeleteTrigger({ className })}
      {...props}
    />
  );
}

const Context = ArkTagsInput.Context;
const HiddenInput = ArkTagsInput.HiddenInput;

export const TagsInput = {
  Root,
  RootProvider,
  Label,
  Control,
  Input,
  ClearTrigger,
  Item,
  ItemPreview,
  ItemText,
  ItemInput,
  ItemDeleteTrigger,
  Context,
  HiddenInput,
};

export { TagsInputVariantContext, useTagsInputVariant };
