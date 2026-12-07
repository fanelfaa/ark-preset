import type { InjectionKey } from "vue";
import type { RatingGroupVariants } from "@ark-preset/core";

export type RatingGroupVariantContext = Pick<RatingGroupVariants, "size" | "orientation">;

export const ratingGroupVariantKey: InjectionKey<RatingGroupVariantContext> =
  Symbol("rating-group-variant");
