import { createRef } from "react";
import { render } from "@testing-library/react";
import { Separator, separatorVariants } from "../src/separator";

describe("Separator", () => {
  it("renders horizontal separator by default with ref and merged className", () => {
    const ref = createRef<HTMLDivElement>();
    const { getByRole } = render(<Separator ref={ref} className="my-sep" />);
    const el = getByRole("separator");
    expect(ref.current).toBe(el);
    expect(el).toHaveAttribute("aria-orientation", "horizontal");
    expect(el.className).toContain("h-px");
    expect(el).toHaveClass("my-sep");
  });

  it("renders vertical orientation", () => {
    const { getByRole } = render(<Separator orientation="vertical" />);
    const el = getByRole("separator");
    expect(el).toHaveAttribute("aria-orientation", "vertical");
    expect(el.className).toContain("w-px");
  });

  it("exports separatorVariants", () => {
    expect(typeof separatorVariants).toBe("function");
  });
});
