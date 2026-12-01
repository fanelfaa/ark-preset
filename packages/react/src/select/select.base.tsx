"use client";

import type { CollectionItem } from "@ark-ui/react/collection";
import { Select as ArkSelect } from "@ark-ui/react/select";
import { selectVariants, labelVariants } from "@ark-preset/core";

const styles = selectVariants();

export type SelectRootProps<T extends CollectionItem = { label: string; value: string }> =
  ArkSelect.RootProps<T> & {
    error?: boolean;
  };

function Root<T extends CollectionItem = { label: string; value: string }>({
  className,
  error,
  ...props
}: SelectRootProps<T>) {
  const localStyles = selectVariants({ error: !!error });
  return <ArkSelect.Root className={localStyles.root({ className })} {...props} />;
}

export type SelectRootProviderProps<T extends CollectionItem = { label: string; value: string }> =
  ArkSelect.RootProviderProps<T>;

function RootProvider<T extends CollectionItem = { label: string; value: string }>({
  className,
  ...props
}: SelectRootProviderProps<T>) {
  return <ArkSelect.RootProvider className={styles.root({ className })} {...props} />;
}

function Label({ className, error, ...props }: ArkSelect.LabelProps & { error?: boolean }) {
  return <ArkSelect.Label className={labelVariants({ className, error })} {...props} />;
}

function Trigger({ className, ...props }: ArkSelect.TriggerProps) {
  return <ArkSelect.Trigger className={styles.trigger({ className })} {...props} />;
}

function ValueText({ className, ...props }: ArkSelect.ValueTextProps) {
  return <ArkSelect.ValueText className={styles.valueText({ className })} {...props} />;
}

function Positioner({ className, ...props }: ArkSelect.PositionerProps) {
  return <ArkSelect.Positioner className={styles.positioner({ className })} {...props} />;
}

function Item({ className, ...props }: ArkSelect.ItemProps) {
  return <ArkSelect.Item className={styles.item({ className })} {...props} />;
}

function ItemText({ className, ...props }: ArkSelect.ItemTextProps) {
  return <ArkSelect.ItemText className={styles.itemText({ className })} {...props} />;
}

function ItemIndicator({ className, ...props }: ArkSelect.ItemIndicatorProps) {
  return <ArkSelect.ItemIndicator className={styles.itemIndicator({ className })} {...props} />;
}

function Control({ className, ...props }: ArkSelect.ControlProps) {
  return <ArkSelect.Control className={styles.control({ className })} {...props} />;
}

function ClearTrigger({ className, ...props }: ArkSelect.ClearTriggerProps) {
  return <ArkSelect.ClearTrigger className={styles.clearTrigger({ className })} {...props} />;
}

function Indicator({ className, ...props }: ArkSelect.IndicatorProps) {
  return <ArkSelect.Indicator className={styles.indicator({ className })} {...props} />;
}

function Content({ className, ...props }: ArkSelect.ContentProps) {
  return <ArkSelect.Content className={styles.content({ className })} {...props} />;
}

export const Select = {
  Root,
  RootProvider,
  Label,
  Trigger,
  ValueText,
  Positioner,
  Item,
  ItemText,
  ItemIndicator,
  Control,
  Indicator,
  Content,
  ClearTrigger,
  HiddenSelect: ArkSelect.HiddenSelect,
  ItemGroup: ArkSelect.ItemGroup,
  ItemGroupLabel: ArkSelect.ItemGroupLabel,
  List: ArkSelect.List,
};
