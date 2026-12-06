import { render } from "@testing-library/react";
import { Menu, MenuTrigger, MenuContent, MenuItem, MenuBase, menuVariants } from "../src/menu";

describe("Menu", () => {
  it("renders the trigger with a chevron indicator", () => {
    const { getByText } = render(
      <Menu>
        <MenuTrigger className="my-trigger">Actions</MenuTrigger>
        <MenuContent>
          <MenuItem value="edit">Edit</MenuItem>
        </MenuContent>
      </Menu>,
    );
    const trigger = getByText("Actions").closest("button");
    expect(trigger).toHaveClass("my-trigger");
    expect(trigger?.querySelector("svg")).toBeInTheDocument();
  });

  it("hides the indicator when hideIndicator is set", () => {
    const { getByText } = render(
      <Menu>
        <MenuTrigger hideIndicator>Actions</MenuTrigger>
      </Menu>,
    );
    expect(getByText("Actions").querySelector("svg")).toBeNull();
  });

  it("exposes base parts and variants", () => {
    expect(MenuBase).toHaveProperty("Content");
    expect(MenuBase).toHaveProperty("Item");
    expect(typeof menuVariants).toBe("function");
  });
});
