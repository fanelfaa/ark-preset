import { createRef } from "react";
import { render } from "@testing-library/react";
import { Skeleton, skeletonVariants } from "../src/skeleton";

describe("Skeleton", () => {
  it("renders skeleton with default classes, ref, and merged className", () => {
    const ref = createRef<HTMLDivElement>();
    const { getByTestId } = render(
      <Skeleton ref={ref} data-testid="skeleton" className="h-4 w-40" />,
    );
    const el = getByTestId("skeleton");
    expect(ref.current).toBe(el);
    expect(el.className).toContain("animate-pulse");
    expect(el.className).toContain("bg-muted");
    expect(el).toHaveClass("h-4", "w-40");
  });

  it("exports skeletonVariants", () => {
    expect(typeof skeletonVariants).toBe("function");
  });
});
