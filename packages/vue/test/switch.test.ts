import { h } from "vue";
import { render } from "@testing-library/vue";
import { Switch, SwitchLabel, SwitchRootProvider, SwitchBase, switchVariants } from "../src/switch";

describe("Switch", () => {
  it("renders a switch with label, custom class, and thumb", () => {
    const { getByText, container } = render(Switch, {
      attrs: { class: "my-switch" },
      slots: { default: () => h(SwitchLabel, null, () => "Notifications") },
    });
    expect(getByText("Notifications")).toBeInTheDocument();
    expect(container.querySelector('[data-part="root"]')).toHaveClass("my-switch");
    expect(container.querySelector('[data-part="thumb"]')).toBeInTheDocument();
    expect(container.querySelector('input[type="checkbox"]')).toBeInTheDocument();
  });

  it("respects defaultChecked and disabled", () => {
    const { container } = render(Switch, {
      attrs: { defaultChecked: true, disabled: true },
      slots: { default: () => h(SwitchLabel, null, () => "Off") },
    });
    const root = container.querySelector('[data-part="root"]');
    expect(root).toHaveAttribute("data-state", "checked");
    expect(root).toHaveAttribute("data-disabled");
  });

  it("exposes RootProvider, base parts, and variants", () => {
    expect(SwitchRootProvider).toBeDefined();
    expect(SwitchBase).toHaveProperty("Root");
    expect(SwitchBase).toHaveProperty("Thumb");
    expect(typeof switchVariants).toBe("function");
  });
});
