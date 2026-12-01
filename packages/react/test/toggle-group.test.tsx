import { render } from "@testing-library/react";
import {
  ToggleGroup,
  ToggleGroupItem,
  ToggleGroupBase,
  toggleGroupVariants,
} from "../src/toggle-group";

describe("ToggleGroup", () => {
  it("renders items and marks the default value as pressed", () => {
    const { getByText } = render(
      <ToggleGroup defaultValue={["left"]} className="my-group">
        <ToggleGroupItem value="left">Left</ToggleGroupItem>
        <ToggleGroupItem value="right">Right</ToggleGroupItem>
      </ToggleGroup>,
    );
    expect(getByText("Left")).toHaveAttribute("data-state", "on");
    expect(getByText("Right")).toHaveAttribute("data-state", "off");
    expect(getByText("Left").parentElement).toHaveClass("my-group");
  });

  it("exposes base parts and variants", () => {
    expect(ToggleGroupBase).toHaveProperty("Root");
    expect(ToggleGroupBase).toHaveProperty("Item");
    expect(typeof toggleGroupVariants).toBe("function");
  });
});
