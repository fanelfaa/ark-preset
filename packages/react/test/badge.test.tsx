import { createRef } from "react";
import { render } from "@testing-library/react";
import { Badge, badgeVariants } from "../src/badge";

describe("Badge", () => {
  it("renders children and default variant styles", () => {
    const { getByText } = render(<Badge>New</Badge>);
    const el = getByText("New");
    expect(el).toBeInTheDocument();
    expect(el.className).toContain("bg-primary");
  });

  it("applies variant styles and merges className", () => {
    const { getByText } = render(
      <Badge variant="outline" className="custom-badge">
        Beta
      </Badge>,
    );
    const el = getByText("Beta");
    expect(el.className).toContain("border-border");
    expect(el).toHaveClass("custom-badge");
  });

  it("forwards ref and supports asChild", () => {
    const ref = createRef<HTMLSpanElement>();
    const { getByText, getByRole } = render(
      <>
        <Badge ref={ref}>RefBadge</Badge>
        <Badge asChild>
          <a href="/tag">TagLink</a>
        </Badge>
      </>,
    );
    expect(ref.current).toBe(getByText("RefBadge"));
    expect(getByRole("link", { name: "TagLink" })).toHaveAttribute("href", "/tag");
  });

  it("exports badgeVariants", () => {
    expect(typeof badgeVariants).toBe("function");
  });
});
