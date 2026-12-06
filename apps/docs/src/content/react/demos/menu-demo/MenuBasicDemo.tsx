/** @jsxImportSource react */
import { MenuTrigger, MenuContent, MenuItem, Menu } from "@ark-preset/react";

const menuItems = [
  { value: "edit", label: "Edit" },
  { value: "duplicate", label: "Duplicate" },
  { value: "delete", label: "Delete" },
];

export default function MenuBasicDemo() {
  return (
    <div>
      <Menu>
        <MenuTrigger>Actions</MenuTrigger>
        <MenuContent>
          {menuItems.map((item) => (
            <MenuItem key={item.value} value={item.value}>
              {item.label}
            </MenuItem>
          ))}
        </MenuContent>
      </Menu>
    </div>
  );
}
