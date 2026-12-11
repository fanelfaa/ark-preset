import { RatingGroupBase } from "./rating-group.base";

const RatingGroupLabel = RatingGroupBase.Label;
const RatingGroupControl = RatingGroupBase.Control;
const RatingGroupContext = RatingGroupBase.Context;
const RatingGroupHiddenInput = RatingGroupBase.HiddenInput;

export { default as RatingGroup } from "./rating-group.svelte";
export { default as RatingGroupItem } from "./rating-group-item.svelte";
export {
  RatingGroupLabel,
  RatingGroupControl,
  RatingGroupContext,
  RatingGroupHiddenInput,
  RatingGroupBase,
};
export { ratingGroupVariants, type RatingGroupVariants } from "@ark-preset/core";
