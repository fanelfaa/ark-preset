"use client";

import type { Menu as ArkMenu } from "@ark-ui/react/menu";
import type { ButtonVariants } from "@ark-preset/core";
import { Menu as MenuBase } from "./menu.base";

const Menu = MenuBase.Root;

function MenuTrigger({
  className,
  variant,
  size,
  hideIndicator = false,
  children,
  ...props
}: ArkMenu.TriggerProps & ButtonVariants & { hideIndicator?: boolean }) {
  return (
    <MenuBase.Trigger className={className} variant={variant || "outline"} size={size} {...props}>
      {children}
      {!hideIndicator && (
        <MenuBase.Indicator>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-4"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </MenuBase.Indicator>
      )}
    </MenuBase.Trigger>
  );
}

function MenuContent({ className, children, ...props }: ArkMenu.ContentProps) {
  return (
    <MenuBase.Positioner>
      <MenuBase.Content className={className} {...props}>
        <MenuBase.Arrow />
        {children}
      </MenuBase.Content>
    </MenuBase.Positioner>
  );
}

function MenuItem({ className, children, ...props }: ArkMenu.ItemProps) {
  return (
    <MenuBase.Item className={className} {...props}>
      <MenuBase.ItemText>{children}</MenuBase.ItemText>
      <MenuBase.ItemIndicator>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-4"
        >
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </MenuBase.ItemIndicator>
    </MenuBase.Item>
  );
}

function MenuTriggerItem({ className, children, ...props }: ArkMenu.TriggerItemProps) {
  return (
    <MenuBase.TriggerItem className={className} {...props}>
      {children}
      <MenuBase.Indicator>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-4"
        >
          <path d="m9 18 6-6-6-6" />
        </svg>
      </MenuBase.Indicator>
    </MenuBase.TriggerItem>
  );
}

function MenuSeparator(props: ArkMenu.SeparatorProps) {
  return <MenuBase.Separator {...props} />;
}

function NestedMenuContent({ className, children, ...props }: ArkMenu.ContentProps) {
  return (
    <MenuBase.Positioner>
      <MenuBase.Content className={className} {...props}>
        {children}
      </MenuBase.Content>
    </MenuBase.Positioner>
  );
}

export { Menu };
export {
  MenuTrigger,
  MenuContent,
  MenuItem,
  MenuTriggerItem,
  MenuSeparator,
  NestedMenuContent,
  MenuBase,
};
export { menuVariants, type MenuVariants } from "@ark-preset/core";
