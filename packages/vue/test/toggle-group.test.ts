import { defineComponent, h } from "vue";
import { render } from "@testing-library/vue";
import {
  ToggleGroup,
  ToggleGroupItem,
  ToggleGroupBase,
  toggleGroupVariants,
} from "../src/toggle-group";

describe("ToggleGroup", () => {
  it("renders items and marks the default value as pressed", () => {
    const Example = defineComponent({
      setup: () => () =>
        h(ToggleGroup, { defaultValue: ["left"], class: "my-group" }, () => [
          h(ToggleGroupItem, { value: "left" }, () => "Left"),
          h(ToggleGroupItem, { value: "right" }, () => "Right"),
        ]),
    });
    const { getByText } = render(Example);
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
