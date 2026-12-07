"use client";

import { createContext, useContext, useState } from "react";
import type { CollectionItem } from "@ark-ui/react/collection";
import { Portal } from "@ark-ui/react/portal";
import type { Select as ArkSelect, SelectOpenChangeDetails } from "@ark-ui/react/select";
import { selectVariants, type SelectVariants } from "@ark-preset/core";
import { ScrollArea } from "../scroll-area";
import { Select as SelectBase } from "./select.base";

function XIcon() {
  return (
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
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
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
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function CheckIcon() {
  return (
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
  );
}

const styles = selectVariants();

type SearchableContextValue = {
  searchable: boolean;
  searchValue: string;
  onSearch: (value: string) => void;
};

const SelectSearchableContext = createContext<SearchableContextValue | undefined>(undefined);

const useSelectSearchable = () => useContext(SelectSearchableContext);

export type SelectProps<T extends CollectionItem = { label: string; value: string }> =
  ArkSelect.RootProps<T> & {
    error?: boolean;
    searchable?: boolean;
    onSearch?: (value: string) => void;
  };

function Select<T extends CollectionItem = { label: string; value: string }>({
  searchable = false,
  onSearch,
  onOpenChange,
  className,
  error,
  positioning,
  ...props
}: SelectProps<T>) {
  const [searchValue, setSearchValue] = useState("");

  const handleSearch = (value: string) => {
    setSearchValue(value);
    onSearch?.(value);
  };

  const handleOpenChange = (details: SelectOpenChangeDetails) => {
    if (details.open && searchable) {
      setSearchValue("");
      onSearch?.("");
    }
    onOpenChange?.(details);
  };

  return (
    <SelectSearchableContext.Provider
      value={{
        searchable,
        searchValue,
        onSearch: handleSearch,
      }}
    >
      <SelectBase.Root
        className={className}
        error={error}
        onOpenChange={handleOpenChange}
        positioning={{ placement: "bottom", sameWidth: true, ...positioning }}
        {...props}
      />
    </SelectSearchableContext.Provider>
  );
}

const SelectLabel = SelectBase.Label;

export type SelectTriggerProps = ArkSelect.TriggerProps & {
  placeholder?: string;
  clearable?: boolean;
};

function SelectTrigger({
  className,
  placeholder = "Select...",
  clearable = false,
  ...props
}: SelectTriggerProps) {
  return (
    <SelectBase.Control className={className}>
      <SelectBase.Trigger {...props}>
        <SelectBase.ValueText placeholder={placeholder} />
        <SelectBase.Indicator>
          <ChevronDownIcon />
        </SelectBase.Indicator>
      </SelectBase.Trigger>
      {clearable && (
        <SelectBase.ClearTrigger className="absolute right-13">
          <XIcon />
        </SelectBase.ClearTrigger>
      )}
    </SelectBase.Control>
  );
}

function SelectContent({ className, children, ...props }: ArkSelect.ContentProps) {
  const ctx = useSelectSearchable();
  return (
    <Portal>
      <SelectBase.Positioner>
        <SelectBase.Content className={className} {...props}>
          {ctx?.searchable && (
            <input
              type="text"
              value={ctx.searchValue}
              onChange={(e) => ctx.onSearch(e.currentTarget.value)}
              placeholder="Search..."
              className={styles.searchInput()}
              onPointerDown={(e) => e.stopPropagation()}
            />
          )}
          <ScrollArea className="max-h-60" orientation="vertical">
            {children}
          </ScrollArea>
        </SelectBase.Content>
      </SelectBase.Positioner>
    </Portal>
  );
}

function SelectItem({ children, ...props }: ArkSelect.ItemProps) {
  return (
    <SelectBase.Item {...props}>
      {typeof children === "string" ? (
        <SelectBase.ItemText>{children}</SelectBase.ItemText>
      ) : (
        children
      )}
      <SelectBase.ItemIndicator>
        <CheckIcon />
      </SelectBase.ItemIndicator>
    </SelectBase.Item>
  );
}

const SelectRootProvider = SelectBase.RootProvider;

export {
  Select,
  SelectLabel,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectRootProvider,
  SelectBase,
  selectVariants,
  type SelectVariants,
};
