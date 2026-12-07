import {
  RatingGroupContext,
  RatingGroupHiddenInput,
  RatingGroupItemContext,
} from "@ark-ui/vue/rating-group";
import RatingGroupRoot from "./rating-group-root.base.vue";
import RatingGroupRootProvider from "./rating-group-root-provider.base.vue";
import RatingGroupLabel from "./rating-group-label.base.vue";
import RatingGroupControl from "./rating-group-control.base.vue";
import RatingGroupItem from "./rating-group-item.base.vue";

export const RatingGroupBase = {
  Root: RatingGroupRoot,
  RootProvider: RatingGroupRootProvider,
  Label: RatingGroupLabel,
  Control: RatingGroupControl,
  Item: RatingGroupItem,
  ItemContext: RatingGroupItemContext,
  Context: RatingGroupContext,
  HiddenInput: RatingGroupHiddenInput,
};
