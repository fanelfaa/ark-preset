/** @jsxImportSource react */
import { createListCollection } from "@ark-ui/react";
import { Listbox, ListboxItem } from "@ark-preset/react";

const frameworks = createListCollection({
  items: [
    { label: "React", value: "react" },
    { label: "Solid", value: "solid" },
    { label: "Vue", value: "vue" },
  ],
});

export default function ListboxHorizontalDemo() {
  return (
    <div>
      <p className="text-sm text-muted-foreground mb-2">Horizontal orientation</p>
      <Listbox collection={frameworks} orientation="horizontal">
        {frameworks.items.map((item) => (
          <ListboxItem key={item.value} item={item}>
            {item.label}
          </ListboxItem>
        ))}
      </Listbox>
    </div>
  );
}
