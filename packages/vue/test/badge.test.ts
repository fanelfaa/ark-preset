import { render } from "@testing-library/vue";
import { Badge, badgeVariants } from "../src/badge";

describe("Badge", () => {
  it("renders children and default variant styles", () => {
    const { getByText } = render(Badge, { slots: { default: "New" } });
    expect(getByText("New").className).toContain("bg-primary");
  });

  it("applies variant styles and merges class", () => {
    const { getByText } = render(Badge, {
      props: { variant: "outline" },
      attrs: { class: "custom-badge" },
      slots: { default: "Beta" },
    });
    const el = getByText("Beta");
    expect(el.className).toContain("border-border");
    expect(el).toHaveClass("custom-badge");
  });

  it("supports asChild", () => {
    const { getByRole } = render(Badge, {
      attrs: { asChild: true },
      slots: { default: '<a href="/tag">TagLink</a>' },
    });
    expect(getByRole("link", { name: "TagLink" }).className).toContain("rounded-full");
  });

  it("exports badgeVariants", () => {
    expect(typeof badgeVariants).toBe("function");
  });
});
