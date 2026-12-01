/** @jsxImportSource react */
import { ToggleGroupBase, ToggleGroupItem } from "@ark-preset/react";
import { useToggleGroup } from "@ark-ui/react/toggle-group";

const alignments = [
  { value: "left", label: "Left" },
  { value: "center", label: "Center" },
  { value: "right", label: "Right" },
];

export default function ToggleGroupRootProviderDemo() {
  const toggleGroup = useToggleGroup({ defaultValue: ["left"] });

  return (
    <div>
      <p className="text-sm text-muted-foreground">Selected: {toggleGroup.value.join(", ")}</p>
      <ToggleGroupBase.RootProvider value={toggleGroup}>
        {alignments.map((alignment) => (
          <ToggleGroupItem key={alignment.value} value={alignment.value}>
            {alignment.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroupBase.RootProvider>
    </div>
  );
}
