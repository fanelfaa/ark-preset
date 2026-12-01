/** @jsxImportSource react */
import { useListCollection } from "@ark-ui/react/collection";
import { useFilter } from "@ark-ui/react/locale";
import { Select, SelectLabel, SelectTrigger, SelectContent, SelectItem } from "@ark-preset/react";

export default function SelectSearchableDemo() {
  const { contains } = useFilter({ sensitivity: "base" });
  const { collection, filter } = useListCollection({
    initialItems: [
      { label: "React", value: "react" },
      { label: "Solid.js", value: "solid" },
      { label: "Vue", value: "vue" },
      { label: "Svelte", value: "svelte" },
      { label: "Angular", value: "angular" },
      { label: "Ember", value: "ember" },
      { label: "Lit", value: "lit" },
      { label: "Preact", value: "preact" },
    ],
    filter: contains,
  });

  return (
    <div>
      <Select collection={collection} searchable onSearch={(value) => filter(value)}>
        <SelectLabel>Framework</SelectLabel>
        <SelectTrigger placeholder="Select a framework" />
        <SelectContent>
          {collection.items.map((item) => (
            <SelectItem key={item.value} item={item}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
