import type { RatingGroupVariants } from "@ark-preset/core";

export type RatingGroupVariantContext = Pick<RatingGroupVariants, "size" | "orientation">;

export const ratingGroupVariantKey = Symbol("rating-group-variant");
