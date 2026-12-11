import { MenuBase } from "./menu.base";

const Menu = MenuBase.Root;
const MenuSeparator = MenuBase.Separator;

export { default as MenuTrigger } from "./menu-trigger.svelte";
export { default as MenuContent } from "./menu-content.svelte";
export { default as MenuItem } from "./menu-item.svelte";
export { default as MenuTriggerItem } from "./menu-trigger-item.svelte";
export { default as NestedMenuContent } from "./nested-menu-content.svelte";
export { Menu, MenuSeparator, MenuBase };
export { menuVariants, type MenuVariants } from "@ark-preset/core";
