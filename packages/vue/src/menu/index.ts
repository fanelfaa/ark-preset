import { MenuBase } from "./menu.base";

const Menu = MenuBase.Root;
const MenuSeparator = MenuBase.Separator;

export { default as MenuTrigger } from "./menu-trigger.vue";
export { default as MenuContent } from "./menu-content.vue";
export { default as MenuItem } from "./menu-item.vue";
export { default as MenuTriggerItem } from "./menu-trigger-item.vue";
export { default as NestedMenuContent } from "./nested-menu-content.vue";
export { Menu, MenuSeparator, MenuBase };
export { menuVariants, type MenuVariants } from "@ark-preset/core";
