import { render } from "@testing-library/svelte";
import { createRawSnippet } from "svelte";
import { Toggle, ToggleIndicator, ToggleBase, toggleVariants } from "../src/toggle";

const text = (s: string) => createRawSnippet(() => ({ render: () => `<span>${s}</span>` }));

describe("Toggle", () => {
  it("renders a button with custom class and pressed state", () => {
    const { getByRole } = render(Toggle, {
      defaultPressed: true,
      class: "my-toggle",
      "aria-label": "Bold",
      children: text("B"),
    });
    const button = getByRole("button", { name: "Bold" });
    expect(button).toHaveClass("my-toggle");
    expect(button).toHaveAttribute("aria-pressed", "true");
  });

  it("is not pressed by default and honors disabled", () => {
    const { getByRole } = render(Toggle, {
      disabled: true,
      "aria-label": "Italic",
      children: text("I"),
    });
    const button = getByRole("button", { name: "Italic" });
    expect(button).toHaveAttribute("aria-pressed", "false");
    expect(button).toBeDisabled();
  });

  it("exposes indicator, base parts, and variants", () => {
    expect(ToggleIndicator).toBeDefined();
    expect(ToggleBase).toHaveProperty("Root");
    expect(typeof toggleVariants).toBe("function");
  });
});
