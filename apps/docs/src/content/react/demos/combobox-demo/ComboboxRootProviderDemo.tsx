/** @jsxImportSource react */
import { useFilter, useListCollection } from "@ark-ui/react";
import { useCombobox } from "@ark-ui/react/combobox";
import {
  ComboboxRootProvider,
  ComboboxLabel,
  ComboboxInputTrigger,
  ComboboxContent,
  ComboboxItem,
} from "@ark-preset/react";

export default function ComboboxRootProviderDemo() {
  const { contains } = useFilter({ sensitivity: "base" });
  const { collection, filter } = useListCollection({
    initialItems: [
      { label: "React", value: "react" },
      { label: "Solid.js", value: "solid" },
      { label: "Vue", value: "vue" },
      { label: "Svelte", value: "svelte" },
    ],
    filter: contains,
  });

  const combobox = useCombobox({
    collection,
    defaultValue: ["solid"],
    onInputValueChange: (e) => filter(e.inputValue),
  });

  return (
    <div className="space-y-4">
      <output className="block text-sm text-muted-foreground">
        Value: {JSON.stringify(combobox.value)}
      </output>

      <ComboboxRootProvider value={combobox}>
        <ComboboxLabel>Framework</ComboboxLabel>
        <ComboboxInputTrigger placeholder="Search frameworks..." />
        <ComboboxContent>
          {collection.items.map((item) => (
            <ComboboxItem key={item.value} item={item}>
              {item.label}
            </ComboboxItem>
          ))}
        </ComboboxContent>
      </ComboboxRootProvider>
    </div>
  );
}
