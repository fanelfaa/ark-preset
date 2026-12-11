import type { SegmentGroupVariants } from "@ark-preset/core";

export type SegmentGroupVariantContext = {
  variant: SegmentGroupVariants["variant"];
  orientation: SegmentGroupVariants["orientation"];
};

export const segmentGroupVariantKey = Symbol("segment-group-variant");
