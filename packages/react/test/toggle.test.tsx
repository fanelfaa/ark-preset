import { render } from "@testing-library/react";
import { Toggle, ToggleIndicator, ToggleBase, toggleVariants } from "../src/toggle";

describe("Toggle", () => {
  it("renders a button with custom class and pressed state", () => {
    const { getByRole } = render(
      <Toggle defaultPressed className="my-toggle" aria-label="Bold">
        B
      </Toggle>,
    );
    const button = getByRole("button", { name: "Bold" });
    expect(button).toHaveClass("my-toggle");
    expect(button).toHaveAttribute("aria-pressed", "true");
  });

  it("is not pressed by default and honors disabled", () => {
    const { getByRole } = render(
      <Toggle disabled aria-label="Italic">
        I
      </Toggle>,
    );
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
