import { render } from "@testing-library/svelte";
import { ToggleGroupBase, toggleGroupVariants } from "../src/toggle-group";
import ToggleGroupExample from "./fixtures/toggle-group-example.svelte";

describe("ToggleGroup", () => {
  it("renders items and marks the default value as pressed", () => {
    const { getByText } = render(ToggleGroupExample);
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
