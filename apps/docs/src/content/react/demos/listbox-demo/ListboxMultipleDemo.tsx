/** @jsxImportSource react */
import { createListCollection } from "@ark-ui/react";
import { Listbox, ListboxItem } from "@ark-preset/react";

const frameworks = createListCollection({
  items: [
    { label: "React", value: "react" },
    { label: "Solid", value: "solid" },
    { label: "Vue", value: "vue" },
    { label: "Svelte", value: "svelte" },
  ],
});

export default function ListboxMultipleDemo() {
  return (
    <div>
      <p className="text-sm text-muted-foreground mb-2">Multiple selection</p>
      <Listbox collection={frameworks} selectionMode="multiple">
        {frameworks.items.map((item) => (
          <ListboxItem key={item.value} item={item}>
            {item.label}
          </ListboxItem>
        ))}
      </Listbox>
    </div>
  );
}
