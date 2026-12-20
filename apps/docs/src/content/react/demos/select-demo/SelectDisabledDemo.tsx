/** @jsxImportSource react */
import { createListCollection } from "@ark-ui/react/select";
import { Select, SelectLabel, SelectTrigger, SelectContent, SelectItem } from "@ark-preset/react";

const frameworks = createListCollection({
  items: [
    { label: "React", value: "react" },
    { label: "Solid.js", value: "solid" },
    { label: "Vue", value: "vue" },
    { label: "Svelte", value: "svelte" },
  ],
});

export default function SelectDisabledDemo() {
  return (
    <div>
      <Select disabled collection={frameworks}>
        <SelectLabel>Framework</SelectLabel>
        <SelectTrigger placeholder="Select a framework" />
        <SelectContent>
          {frameworks.items.map((item) => (
            <SelectItem key={item.value} item={item}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
