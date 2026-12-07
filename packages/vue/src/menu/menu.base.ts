import { MenuRoot, MenuRootProvider, MenuRadioItemGroup } from "@ark-ui/vue/menu";
import MenuTrigger from "./menu-trigger.base.vue";
import MenuIndicator from "./menu-indicator.base.vue";
import MenuPositioner from "./menu-positioner.base.vue";
import MenuArrow from "./menu-arrow.base.vue";
import MenuArrowTip from "./menu-arrow-tip.base.vue";
import MenuSeparator from "./menu-separator.base.vue";
import MenuContextTrigger from "./menu-context-trigger.base.vue";
import MenuTriggerItem from "./menu-trigger-item.base.vue";
import MenuContent from "./menu-content.base.vue";
import MenuItem from "./menu-item.base.vue";
import MenuItemText from "./menu-item-text.base.vue";
import MenuItemIndicator from "./menu-item-indicator.base.vue";
import MenuCheckboxItem from "./menu-checkbox-item.base.vue";
import MenuRadioItem from "./menu-radio-item.base.vue";
import MenuItemGroup from "./menu-item-group.base.vue";
import MenuItemGroupLabel from "./menu-item-group-label.base.vue";

export const MenuBase = {
  Root: MenuRoot,
  RootProvider: MenuRootProvider,
  Trigger: MenuTrigger,
  RadioItemGroup: MenuRadioItemGroup,
  Indicator: MenuIndicator,
  Positioner: MenuPositioner,
  Arrow: MenuArrow,
  ArrowTip: MenuArrowTip,
  Separator: MenuSeparator,
  ContextTrigger: MenuContextTrigger,
  TriggerItem: MenuTriggerItem,
  Content: MenuContent,
  Item: MenuItem,
  ItemText: MenuItemText,
  ItemIndicator: MenuItemIndicator,
  CheckboxItem: MenuCheckboxItem,
  RadioItem: MenuRadioItem,
  ItemGroup: MenuItemGroup,
  ItemGroupLabel: MenuItemGroupLabel,
};
