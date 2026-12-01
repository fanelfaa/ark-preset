"use client";

import { ToggleGroup as ArkToggleGroup } from "@ark-ui/react/toggle-group";
import { toggleGroupVariants, type ToggleGroupVariants } from "@ark-preset/core";

const styles = toggleGroupVariants();

function Root({ className, ...props }: ArkToggleGroup.RootProps) {
  return <ArkToggleGroup.Root className={styles.root({ className })} {...props} />;
}

function RootProvider({ className, ...props }: ArkToggleGroup.RootProviderProps) {
  return <ArkToggleGroup.RootProvider className={styles.root({ className })} {...props} />;
}

function Item({ className, size, ...props }: ArkToggleGroup.ItemProps & ToggleGroupVariants) {
  return <ArkToggleGroup.Item className={styles.item({ className, size })} {...props} />;
}

export const ToggleGroup = { Root, RootProvider, Item };
