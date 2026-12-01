"use client";

import type { ComponentProps } from "react";
import type { CollectionItem } from "@ark-ui/react/collection";
import { createContext, useContext } from "react";
import { Listbox as ArkListbox } from "@ark-ui/react/listbox";
import { listboxVariants, type ListboxVariants } from "@ark-preset/core";

type ListboxVariantContextValue = Pick<ListboxVariants, "orientation">;

const ListboxVariantContext = createContext<ListboxVariantContextValue>({});

const useListboxVariant = () => useContext(ListboxVariantContext);

const styles = listboxVariants();

type RootProps<T extends CollectionItem = { label: string; value: string }> =
  ArkListbox.RootProps<T> & ListboxVariants;

function Root<T extends CollectionItem = { label: string; value: string }>({
  className,
  orientation,
  ...props
}: RootProps<T>) {
  return (
    <ListboxVariantContext.Provider value={{ orientation }}>
      <ArkListbox.Root
        className={styles.root({ className, orientation })}
        orientation={orientation}
        {...props}
      />
    </ListboxVariantContext.Provider>
  );
}

type RootProviderProps<T extends CollectionItem = { label: string; value: string }> =
  ArkListbox.RootProviderProps<T> & ListboxVariants;

function RootProvider<T extends CollectionItem = { label: string; value: string }>({
  className,
  orientation,
  ...props
}: RootProviderProps<T>) {
  return (
    <ListboxVariantContext.Provider value={{ orientation }}>
      <ArkListbox.RootProvider className={styles.root({ className, orientation })} {...props} />
    </ListboxVariantContext.Provider>
  );
}

type ContentProps = ComponentProps<typeof ArkListbox.Content> & ListboxVariants;

function Content({ className, orientation, ...props }: ContentProps) {
  const ctx = useListboxVariant();
  return (
    <ArkListbox.Content
      className={styles.content({ className, orientation: orientation ?? ctx?.orientation })}
      {...props}
    />
  );
}

type ItemProps = ComponentProps<typeof ArkListbox.Item> & ListboxVariants;

function Item({ className, orientation, ...props }: ItemProps) {
  const ctx = useListboxVariant();
  return (
    <ArkListbox.Item
      className={styles.item({ className, orientation: orientation ?? ctx?.orientation })}
      {...props}
    />
  );
}

function ItemText({ className, ...props }: ComponentProps<typeof ArkListbox.ItemText>) {
  return <ArkListbox.ItemText className={styles.itemText({ className })} {...props} />;
}

function ItemIndicator({ className, ...props }: ComponentProps<typeof ArkListbox.ItemIndicator>) {
  return <ArkListbox.ItemIndicator className={styles.itemIndicator({ className })} {...props} />;
}

function Empty({ ...props }: ComponentProps<typeof ArkListbox.Empty>) {
  return <ArkListbox.Empty {...props} />;
}

function ItemGroup({ ...props }: ComponentProps<typeof ArkListbox.ItemGroup>) {
  return <ArkListbox.ItemGroup {...props} />;
}

function ItemGroupLabel({ ...props }: ComponentProps<typeof ArkListbox.ItemGroupLabel>) {
  return <ArkListbox.ItemGroupLabel {...props} />;
}

function ValueText({ ...props }: ComponentProps<typeof ArkListbox.ValueText>) {
  return <ArkListbox.ValueText {...props} />;
}

function Input({ ...props }: ComponentProps<typeof ArkListbox.Input>) {
  return <ArkListbox.Input {...props} />;
}

export const Listbox = {
  Root,
  RootProvider,
  Content,
  Item,
  ItemText,
  ItemIndicator,
  Empty,
  ItemGroup,
  ItemGroupLabel,
  ValueText,
  Input,
};

export { ListboxVariantContext, useListboxVariant };
