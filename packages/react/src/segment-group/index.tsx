"use client";

import { SegmentGroup as ArkSegmentGroup } from "@ark-ui/react/segment-group";
import { segmentGroupVariants, type SegmentGroupVariants } from "@ark-preset/core";
import { SegmentGroup as SegmentGroupBase } from "./segment-group.base";

function SegmentGroup({
  variant,
  orientation,
  children,
  ...props
}: ArkSegmentGroup.RootProps & SegmentGroupVariants) {
  return (
    <SegmentGroupBase.Root variant={variant} orientation={orientation} {...props}>
      <SegmentGroupBase.Indicator />
      {children}
    </SegmentGroupBase.Root>
  );
}

function SegmentGroupItem({
  children,
  ...props
}: ArkSegmentGroup.ItemProps & SegmentGroupVariants) {
  return (
    <SegmentGroupBase.Item {...props}>
      <SegmentGroupBase.ItemText>{children}</SegmentGroupBase.ItemText>
      <SegmentGroupBase.ItemControl />
      <SegmentGroupBase.ItemHiddenInput />
    </SegmentGroupBase.Item>
  );
}

export {
  SegmentGroup,
  SegmentGroupItem,
  SegmentGroupBase,
  segmentGroupVariants,
  type SegmentGroupVariants,
};
