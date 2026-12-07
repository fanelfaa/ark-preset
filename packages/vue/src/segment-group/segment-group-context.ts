import type { InjectionKey, Ref } from "vue";
import type { SegmentGroupVariants } from "@ark-preset/core";

export type SegmentGroupVariantContext = {
  variant: Ref<SegmentGroupVariants["variant"]>;
  orientation: Ref<SegmentGroupVariants["orientation"]>;
};

export const segmentGroupVariantKey: InjectionKey<SegmentGroupVariantContext> =
  Symbol("segment-group-variant");
