import { createRef } from "react";
import { render } from "@testing-library/react";
import { Spinner, spinnerVariants } from "../src/spinner";

describe("Spinner", () => {
  it("renders status role, svg icon, ref, and default md size", () => {
    const ref = createRef<HTMLSpanElement>();
    const { getByRole } = render(<Spinner ref={ref} className="my-spinner" />);
    const el = getByRole("status", { name: "Loading" });
    expect(ref.current).toBe(el);
    expect(el.className).toContain("size-5");
    expect(el.className).toContain("animate-spin");
    expect(el).toHaveClass("my-spinner");
    expect(el.querySelector("svg")).toBeInTheDocument();
  });

  it("applies size variants", () => {
    const { getByRole, rerender } = render(<Spinner size="sm" />);
    expect(getByRole("status").className).toContain("size-4");

    rerender(<Spinner size="lg" />);
    expect(getByRole("status").className).toContain("size-6");

    rerender(<Spinner size="xl" />);
    expect(getByRole("status").className).toContain("size-8");
  });

  it("exports spinnerVariants", () => {
    expect(typeof spinnerVariants).toBe("function");
  });
});
