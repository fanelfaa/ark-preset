/** @jsxImportSource react */
import { SegmentGroupBase } from "@ark-preset/react";
import { useSegmentGroup } from "@ark-ui/react/segment-group";

const frameworks = ["React", "Solid", "Vue"];

export default function SegmentGroupRootProviderDemo() {
  const segmentGroup = useSegmentGroup({ defaultValue: "React" });

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">Selected: {segmentGroup.value}</p>
      <SegmentGroupBase.RootProvider value={segmentGroup}>
        <SegmentGroupBase.Indicator />
        {frameworks.map((framework) => (
          <SegmentGroupBase.Item key={framework} value={framework}>
            <SegmentGroupBase.ItemText>{framework}</SegmentGroupBase.ItemText>
            <SegmentGroupBase.ItemControl />
            <SegmentGroupBase.ItemHiddenInput />
          </SegmentGroupBase.Item>
        ))}
      </SegmentGroupBase.RootProvider>
    </div>
  );
}
