/** @jsxImportSource react */
import { SegmentGroup, SegmentGroupItem } from "@ark-preset/react";

export default function SegmentGroupVerticalDemo() {
  return (
    <SegmentGroup defaultValue="Svelte" orientation="vertical">
      <SegmentGroupItem value="Svelte">Svelte</SegmentGroupItem>
      <SegmentGroupItem value="Vue">Vue</SegmentGroupItem>
    </SegmentGroup>
  );
}
