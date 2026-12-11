import { Menu } from "@ark-ui/svelte/menu";
import MenuTrigger from "./menu-trigger.base.svelte";
import MenuIndicator from "./menu-indicator.base.svelte";
import MenuPositioner from "./menu-positioner.base.svelte";
import MenuArrow from "./menu-arrow.base.svelte";
import MenuArrowTip from "./menu-arrow-tip.base.svelte";
import MenuSeparator from "./menu-separator.base.svelte";
import MenuContextTrigger from "./menu-context-trigger.base.svelte";
import MenuTriggerItem from "./menu-trigger-item.base.svelte";
import MenuContent from "./menu-content.base.svelte";
import MenuItem from "./menu-item.base.svelte";
import MenuItemText from "./menu-item-text.base.svelte";
import MenuItemIndicator from "./menu-item-indicator.base.svelte";
import MenuCheckboxItem from "./menu-checkbox-item.base.svelte";
import MenuRadioItem from "./menu-radio-item.base.svelte";
import MenuItemGroup from "./menu-item-group.base.svelte";
import MenuItemGroupLabel from "./menu-item-group-label.base.svelte";

export const MenuBase = {
  Root: Menu.Root,
  RootProvider: Menu.RootProvider,
  Trigger: MenuTrigger,
  RadioItemGroup: Menu.RadioItemGroup,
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
