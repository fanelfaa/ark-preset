import { render } from "@testing-library/svelte";
import { Skeleton, skeletonVariants } from "../src/skeleton";

describe("Skeleton", () => {
  it("renders skeleton with default classes and merged class", () => {
    const { getByTestId } = render(Skeleton, { "data-testid": "skeleton", class: "h-4 w-40" });
    const el = getByTestId("skeleton");
    expect(el.className).toContain("animate-pulse");
    expect(el.className).toContain("bg-muted");
    expect(el).toHaveClass("h-4", "w-40");
  });

  it("exports skeletonVariants", () => {
    expect(typeof skeletonVariants).toBe("function");
  });
});
