import { render } from "@testing-library/svelte";
import { SwitchRootProvider, SwitchBase, switchVariants } from "../src/switch";
import SwitchExample from "./fixtures/switch-example.svelte";

describe("Switch", () => {
  it("renders a switch with label, custom class, and thumb", () => {
    const { getByText, container } = render(SwitchExample, { class: "my-switch" });
    expect(getByText("Notifications")).toBeInTheDocument();
    expect(container.querySelector('[data-part="root"]')).toHaveClass("my-switch");
    expect(container.querySelector('[data-part="thumb"]')).toBeInTheDocument();
    expect(container.querySelector('input[type="checkbox"]')).toBeInTheDocument();
  });

  it("respects defaultChecked and disabled", () => {
    const { container } = render(SwitchExample, { defaultChecked: true, disabled: true });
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
