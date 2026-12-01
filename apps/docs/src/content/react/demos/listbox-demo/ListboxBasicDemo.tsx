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

export default function ListboxBasicDemo() {
  return (
    <Listbox collection={frameworks}>
      {frameworks.items.map((item) => (
        <ListboxItem key={item.value} item={item}>
          {item.label}
        </ListboxItem>
      ))}
    </Listbox>
  );
}
