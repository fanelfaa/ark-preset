import { RatingGroup } from "@ark-ui/svelte/rating-group";
import RatingGroupRoot from "./rating-group-root.base.svelte";
import RatingGroupRootProvider from "./rating-group-root-provider.base.svelte";
import RatingGroupLabel from "./rating-group-label.base.svelte";
import RatingGroupControl from "./rating-group-control.base.svelte";
import RatingGroupItem from "./rating-group-item.base.svelte";

export const RatingGroupBase = {
  Root: RatingGroupRoot,
  RootProvider: RatingGroupRootProvider,
  Label: RatingGroupLabel,
  Control: RatingGroupControl,
  Item: RatingGroupItem,
  ItemContext: RatingGroup.ItemContext,
  Context: RatingGroup.Context,
  HiddenInput: RatingGroup.HiddenInput,
};
