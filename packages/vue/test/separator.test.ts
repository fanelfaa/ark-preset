import { render } from "@testing-library/vue";
import { Separator, separatorVariants } from "../src/separator";

describe("Separator", () => {
  it("renders horizontal separator by default with merged class", () => {
    const { getByRole } = render(Separator, { attrs: { class: "my-sep" } });
    const el = getByRole("separator");
    expect(el).toHaveAttribute("aria-orientation", "horizontal");
    expect(el.className).toContain("h-px");
    expect(el).toHaveClass("my-sep");
  });

  it("renders vertical orientation", () => {
    const { getByRole } = render(Separator, { props: { orientation: "vertical" } });
    const el = getByRole("separator");
    expect(el).toHaveAttribute("aria-orientation", "vertical");
    expect(el.className).toContain("w-px");
  });

  it("exports separatorVariants", () => {
    expect(typeof separatorVariants).toBe("function");
  });
});
