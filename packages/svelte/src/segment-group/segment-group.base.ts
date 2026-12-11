import { SegmentGroup } from "@ark-ui/svelte/segment-group";
import SegmentGroupRoot from "./segment-group-root.base.svelte";
import SegmentGroupRootProvider from "./segment-group-root-provider.base.svelte";
import SegmentGroupLabel from "./segment-group-label.base.svelte";
import SegmentGroupItem from "./segment-group-item.base.svelte";
import SegmentGroupItemText from "./segment-group-item-text.base.svelte";
import SegmentGroupItemControl from "./segment-group-item-control.base.svelte";
import SegmentGroupIndicator from "./segment-group-indicator.base.svelte";

export const SegmentGroupBase = {
  Root: SegmentGroupRoot,
  RootProvider: SegmentGroupRootProvider,
  Label: SegmentGroupLabel,
  Item: SegmentGroupItem,
  ItemText: SegmentGroupItemText,
  ItemControl: SegmentGroupItemControl,
  ItemHiddenInput: SegmentGroup.ItemHiddenInput,
  Indicator: SegmentGroupIndicator,
};
