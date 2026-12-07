import { render, fireEvent } from "@testing-library/vue";
import { Button, buttonVariants } from "../src/button";

describe("Button", () => {
  it("renders children", () => {
    const { getByText } = render(Button, { slots: { default: "Click me" } });
    expect(getByText("Click me")).toBeInTheDocument();
  });

  it("applies default and custom variant/size classes", () => {
    const { getByRole, rerender } = render(Button, { slots: { default: "Default" } });
    expect(getByRole("button").className).toContain("bg-primary");
    expect(getByRole("button").className).toContain("h-8");

    rerender({ variant: "destructive", size: "lg" });
    return Promise.resolve().then(() => {
      expect(getByRole("button").className).toContain("bg-destructive");
      expect(getByRole("button").className).toContain("h-10");
    });
  });

  it("merges custom class and lets it override conflicting utilities", () => {
    const { getByRole } = render(Button, {
      attrs: { class: "my-btn h-12" },
      slots: { default: "x" },
    });
    const btn = getByRole("button");
    expect(btn).toHaveClass("my-btn", "h-12");
    expect(btn.className).not.toContain("h-8");
  });

  it("handles disabled state and click events", async () => {
    const onClick = vi.fn();
    const { getByRole } = render(Button, { attrs: { onClick }, slots: { default: "Click" } });
    await fireEvent.click(getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("does not fire click when disabled", async () => {
    const onClick = vi.fn();
    const { getByRole } = render(Button, {
      attrs: { onClick, disabled: true },
      slots: { default: "Disabled" },
    });
    expect(getByRole("button")).toBeDisabled();
    await fireEvent.click(getByRole("button"));
    expect(onClick).not.toHaveBeenCalled();
  });

  it("supports asChild polymorphism", () => {
    const { getByRole } = render(Button, {
      attrs: { asChild: true },
      slots: { default: '<a href="/docs">Docs</a>' },
    });
    const link = getByRole("link", { name: "Docs" });
    expect(link).toHaveAttribute("href", "/docs");
    expect(link.className).toContain("inline-flex");
  });

  it("exports buttonVariants", () => {
    expect(typeof buttonVariants).toBe("function");
  });
});
