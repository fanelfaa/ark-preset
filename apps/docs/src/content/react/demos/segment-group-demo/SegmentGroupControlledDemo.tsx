/** @jsxImportSource react */
import { useState } from "react";
import { SegmentGroup, SegmentGroupItem } from "@ark-preset/react";

const frameworks = ["React", "Solid", "Vue"];

export default function SegmentGroupControlledDemo() {
  const [value, setValue] = useState("Solid");

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">Selected: {value}</p>
      <SegmentGroup value={value} onValueChange={(e) => setValue(e.value || "Solid")}>
        {frameworks.map((framework) => (
          <SegmentGroupItem key={framework} value={framework}>
            {framework}
          </SegmentGroupItem>
        ))}
      </SegmentGroup>
    </div>
  );
}
