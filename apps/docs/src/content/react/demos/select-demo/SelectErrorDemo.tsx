/** @jsxImportSource react */
import { createListCollection } from "@ark-ui/react/select";
import {
  SelectBase,
  SelectLabel,
  SelectTrigger,
  SelectContent,
  SelectItem,
} from "@ark-preset/react";

const items = createListCollection({
  items: [
    { label: "React", value: "react" },
    { label: "Solid.js", value: "solid" },
  ],
});

export default function SelectErrorDemo() {
  return (
    <div>
      <SelectBase.Root collection={items} error>
        <SelectLabel>Framework</SelectLabel>
        <SelectTrigger placeholder="Select..." />
        <SelectContent>
          {items.items.map((item) => (
            <SelectItem key={item.value} item={item}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </SelectBase.Root>
    </div>
  );
}
