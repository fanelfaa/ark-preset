"use client";

import type { ComponentProps } from "react";
import type { CollectionItem } from "@ark-ui/react/collection";
import { Listbox as ArkListbox } from "@ark-ui/react/listbox";
import { Listbox as ListboxBase } from "./listbox.base";

function Listbox<T extends CollectionItem = { label: string; value: string }>({
  children,
  ...props
}: ComponentProps<typeof ListboxBase.Root<T>>) {
  return (
    <ListboxBase.Root {...props}>
      <ListboxBase.Content>{children}</ListboxBase.Content>
    </ListboxBase.Root>
  );
}

function ListboxItem({ children, ...props }: ComponentProps<typeof ArkListbox.Item>) {
  return (
    <ListboxBase.Item {...props}>
      <ListboxBase.ItemText>{children}</ListboxBase.ItemText>
      <ListboxBase.ItemIndicator>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-4"
        >
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </ListboxBase.ItemIndicator>
    </ListboxBase.Item>
  );
}

const ListboxContent = ListboxBase.Content;
const ListboxEmpty = ListboxBase.Empty;
const ListboxRootProvider = ListboxBase.RootProvider;

export { Listbox, ListboxItem, ListboxContent, ListboxEmpty, ListboxRootProvider, ListboxBase };

export { listboxVariants, type ListboxVariants } from "@ark-preset/core";
