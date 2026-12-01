/** @jsxImportSource react */
import { useSelect, createListCollection } from "@ark-ui/react/select";
import {
  SelectRootProvider,
  SelectLabel,
  SelectTrigger,
  SelectContent,
  SelectItem,
} from "@ark-preset/react";

const frameworks = createListCollection({
  items: [
    { label: "React", value: "react" },
    { label: "Solid.js", value: "solid" },
    { label: "Vue", value: "vue" },
    { label: "Svelte", value: "svelte" },
  ],
});

export default function SelectRootProviderDemo() {
  const select = useSelect({ collection: frameworks, defaultValue: ["solid"] });

  return (
    <div className="space-y-4">
      <output className="block text-sm text-muted-foreground">
        Value: {JSON.stringify(select.value)}
      </output>

      <SelectRootProvider value={select}>
        <SelectLabel>Framework</SelectLabel>
        <SelectTrigger placeholder="Select a framework" />
        <SelectContent>
          {frameworks.items.map((item) => (
            <SelectItem key={item.value} item={item}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </SelectRootProvider>
    </div>
  );
}
