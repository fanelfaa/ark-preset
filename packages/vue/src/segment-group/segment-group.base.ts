import { SegmentGroupItemHiddenInput } from "@ark-ui/vue/segment-group";
import SegmentGroupRoot from "./segment-group-root.base.vue";
import SegmentGroupRootProvider from "./segment-group-root-provider.base.vue";
import SegmentGroupLabel from "./segment-group-label.base.vue";
import SegmentGroupItem from "./segment-group-item.base.vue";
import SegmentGroupItemText from "./segment-group-item-text.base.vue";
import SegmentGroupItemControl from "./segment-group-item-control.base.vue";
import SegmentGroupIndicator from "./segment-group-indicator.base.vue";

export const SegmentGroupBase = {
  Root: SegmentGroupRoot,
  RootProvider: SegmentGroupRootProvider,
  Label: SegmentGroupLabel,
  Item: SegmentGroupItem,
  ItemText: SegmentGroupItemText,
  ItemControl: SegmentGroupItemControl,
  ItemHiddenInput: SegmentGroupItemHiddenInput,
  Indicator: SegmentGroupIndicator,
};
