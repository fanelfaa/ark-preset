import { render } from "@testing-library/svelte";
import { MenuBase, menuVariants } from "../src/menu";
import Example from "./fixtures/menu-example.svelte";

describe("Menu", () => {
  it("renders the trigger with a chevron indicator", () => {
    const { getByText } = render(Example);
    const trigger = getByText("Actions").closest("button");
    expect(trigger).toHaveClass("my-trigger");
    expect(trigger?.querySelector("svg")).toBeInTheDocument();
  });

  it("hides the indicator when hideIndicator is set", () => {
    const { getByText } = render(Example, { hideIndicator: true });
    expect(getByText("Actions").closest("button")?.querySelector("svg")).toBeNull();
  });

  it("exposes base parts and variants", () => {
    expect(MenuBase).toHaveProperty("Content");
    expect(MenuBase).toHaveProperty("Item");
    expect(typeof menuVariants).toBe("function");
  });
});
