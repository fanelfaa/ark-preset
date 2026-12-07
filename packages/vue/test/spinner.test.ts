import { render } from "@testing-library/vue";
import { Spinner, spinnerVariants } from "../src/spinner";

describe("Spinner", () => {
  it("renders status role, svg icon, and default md size", () => {
    const { getByRole } = render(Spinner, { attrs: { class: "my-spinner" } });
    const el = getByRole("status", { name: "Loading" });
    expect(el.className).toContain("size-5");
    expect(el.className).toContain("animate-spin");
    expect(el).toHaveClass("my-spinner");
    expect(el.querySelector("svg")).toBeInTheDocument();
  });

  it("applies size variants", async () => {
    const { getByRole, rerender } = render(Spinner, { props: { size: "sm" } });
    expect(getByRole("status").className).toContain("size-4");

    await rerender({ size: "lg" });
    expect(getByRole("status").className).toContain("size-6");

    await rerender({ size: "xl" });
    expect(getByRole("status").className).toContain("size-8");
  });

  it("exports spinnerVariants", () => {
    expect(typeof spinnerVariants).toBe("function");
  });
});
