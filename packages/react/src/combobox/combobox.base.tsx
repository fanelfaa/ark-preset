"use client";

import type { ComponentProps } from "react";
import type { CollectionItem } from "@ark-ui/react/collection";
import { Combobox as ArkCombobox } from "@ark-ui/react/combobox";
import { comboboxVariants, labelVariants } from "@ark-preset/core";

const styles = comboboxVariants();

type ComboboxRootProps<T extends CollectionItem = { label: string; value: string }> =
  ArkCombobox.RootProps<T> & {
    error?: boolean;
  };

function Root<T extends CollectionItem = { label: string; value: string }>({
  className,
  error,
  ...props
}: ComboboxRootProps<T>) {
  return (
    <ArkCombobox.Root
      className={styles.root({ className })}
      data-error={error ? "" : undefined}
      {...props}
    />
  );
}

function RootProvider<T extends CollectionItem = { label: string; value: string }>({
  className,
  ...props
}: ArkCombobox.RootProviderProps<T>) {
  return <ArkCombobox.RootProvider className={styles.root({ className })} {...props} />;
}

type LabelProps = ComponentProps<typeof ArkCombobox.Label> & { error?: boolean };

function Label({ className, error, ...props }: LabelProps) {
  return <ArkCombobox.Label className={labelVariants({ className, error })} {...props} />;
}

function Input({ className, ...props }: ComponentProps<typeof ArkCombobox.Input>) {
  return <ArkCombobox.Input className={styles.input({ className })} {...props} />;
}

function Trigger({ className, ...props }: ComponentProps<typeof ArkCombobox.Trigger>) {
  return <ArkCombobox.Trigger className={styles.trigger({ className })} {...props} />;
}

function Positioner({ className, ...props }: ComponentProps<typeof ArkCombobox.Positioner>) {
  return <ArkCombobox.Positioner className={styles.positioner({ className })} {...props} />;
}

function List({ className, ...props }: ComponentProps<typeof ArkCombobox.List>) {
  return <ArkCombobox.List className={styles.list({ className })} {...props} />;
}

function Item({ className, ...props }: ComponentProps<typeof ArkCombobox.Item>) {
  return <ArkCombobox.Item className={styles.item({ className })} {...props} />;
}

function ItemText({ className, ...props }: ComponentProps<typeof ArkCombobox.ItemText>) {
  return <ArkCombobox.ItemText className={styles.itemText({ className })} {...props} />;
}

function ItemIndicator({ className, ...props }: ComponentProps<typeof ArkCombobox.ItemIndicator>) {
  return <ArkCombobox.ItemIndicator className={styles.itemIndicator({ className })} {...props} />;
}

function Empty({ className, ...props }: ComponentProps<typeof ArkCombobox.Empty>) {
  return <ArkCombobox.Empty className={styles.empty({ className })} {...props} />;
}

function Control({ className, ...props }: ComponentProps<typeof ArkCombobox.Control>) {
  return <ArkCombobox.Control className={styles.control({ className })} {...props} />;
}

function ClearTrigger({ className, ...props }: ComponentProps<typeof ArkCombobox.ClearTrigger>) {
  return <ArkCombobox.ClearTrigger className={styles.clearTrigger({ className })} {...props} />;
}

function Content({ className, ...props }: ComponentProps<typeof ArkCombobox.Content>) {
  return <ArkCombobox.Content className={styles.content({ className })} {...props} />;
}

const ItemGroup = ArkCombobox.ItemGroup;
const ItemGroupLabel = ArkCombobox.ItemGroupLabel;

export const Combobox = {
  Root,
  RootProvider,
  Label,
  Input,
  Trigger,
  Positioner,
  List,
  Item,
  ItemText,
  ItemIndicator,
  Empty,
  Control,
  ClearTrigger,
  Content,
  ItemGroup,
  ItemGroupLabel,
};
