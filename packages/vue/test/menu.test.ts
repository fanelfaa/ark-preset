import { defineComponent, h } from "vue";
import { render } from "@testing-library/vue";
import { Menu, MenuTrigger, MenuContent, MenuItem, MenuBase, menuVariants } from "../src/menu";

describe("Menu", () => {
  it("renders the trigger with a chevron indicator", () => {
    const Example = defineComponent({
      setup: () => () =>
        h(Menu, null, () => [
          h(MenuTrigger, { class: "my-trigger" }, () => "Actions"),
          h(MenuContent, null, () => h(MenuItem, { value: "edit" }, () => "Edit")),
        ]),
    });
    const { getByText } = render(Example);
    const trigger = getByText("Actions").closest("button");
    expect(trigger).toHaveClass("my-trigger");
    expect(trigger?.querySelector("svg")).toBeInTheDocument();
  });

  it("hides the indicator when hideIndicator is set", () => {
    const Example = defineComponent({
      setup: () => () =>
        h(Menu, null, () => h(MenuTrigger, { hideIndicator: true }, () => "Actions")),
    });
    const { getByText } = render(Example);
    expect(getByText("Actions").querySelector("svg")).toBeNull();
  });

  it("exposes base parts and variants", () => {
    expect(MenuBase).toHaveProperty("Content");
    expect(MenuBase).toHaveProperty("Item");
    expect(typeof menuVariants).toBe("function");
  });
});
