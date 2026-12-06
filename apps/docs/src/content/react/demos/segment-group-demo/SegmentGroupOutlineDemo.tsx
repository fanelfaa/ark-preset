/** @jsxImportSource react */
import { SegmentGroup, SegmentGroupItem } from "@ark-preset/react";

const frameworks = ["React", "Solid", "Vue"];

export default function SegmentGroupOutlineDemo() {
  return (
    <div>
      <SegmentGroup defaultValue="React" variant="outline">
        {frameworks.map((framework) => (
          <SegmentGroupItem key={framework} value={framework}>
            {framework}
          </SegmentGroupItem>
        ))}
      </SegmentGroup>
    </div>
  );
}
