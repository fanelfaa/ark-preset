import { render } from "@testing-library/react";
import { Switch, SwitchLabel, SwitchRootProvider, SwitchBase, switchVariants } from "../src/switch";

describe("Switch", () => {
  it("renders a switch with label, custom class, and thumb", () => {
    const { getByText, container } = render(
      <Switch className="my-switch">
        <SwitchLabel>Notifications</SwitchLabel>
      </Switch>,
    );
    expect(getByText("Notifications")).toBeInTheDocument();
    expect(container.querySelector('[data-part="root"]')).toHaveClass("my-switch");
    expect(container.querySelector('[data-part="thumb"]')).toBeInTheDocument();
    expect(container.querySelector('input[type="checkbox"]')).toBeInTheDocument();
  });

  it("respects defaultChecked and disabled", () => {
    const { container } = render(
      <Switch defaultChecked disabled>
        <SwitchLabel>Off</SwitchLabel>
      </Switch>,
    );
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
