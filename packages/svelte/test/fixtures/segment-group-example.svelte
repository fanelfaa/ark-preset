<script lang="ts">
  import { SegmentGroup, SegmentGroupItem } from "../../src/segment-group";

  let { variant, class: className }: { variant?: "outline"; class?: string } = $props();
</script>

<SegmentGroup defaultValue="React" {variant} class={className}>
  <SegmentGroupItem value="React">React</SegmentGroupItem>
  <SegmentGroupItem value="Vue">Vue</SegmentGroupItem>
</SegmentGroup>
