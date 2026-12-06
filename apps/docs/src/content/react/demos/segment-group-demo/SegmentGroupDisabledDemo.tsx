/** @jsxImportSource react */
import { SegmentGroup, SegmentGroupItem } from "@ark-preset/react";

const frameworks = ["React", "Solid", "Vue"];

export default function SegmentGroupDisabledDemo() {
  return (
    <div>
      <SegmentGroup defaultValue="React">
        {frameworks.map((framework) => (
          <SegmentGroupItem key={framework} value={framework} disabled={framework === "Vue"}>
            {framework}
          </SegmentGroupItem>
        ))}
      </SegmentGroup>
    </div>
  );
}
