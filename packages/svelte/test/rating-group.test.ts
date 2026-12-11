import { render } from "@testing-library/svelte";
import { createRawSnippet } from "svelte";
import {
  RatingGroup,
  RatingGroupLabel,
  RatingGroupBase,
  ratingGroupVariants,
} from "../src/rating-group";

describe("RatingGroup", () => {
  it("renders one item per count and the label", () => {
    const { getByText, container } = render(RatingGroup, {
      count: 5,
      defaultValue: 3,
      class: "my-rating",
      children: createRawSnippet(() => ({ render: () => `<span>Rate this</span>` })),
    });
    expect(getByText("Rate this")).toBeInTheDocument();
    expect(container.querySelectorAll("[data-part='item']")).toHaveLength(5);
    expect(container.querySelector("[data-part='root']")).toHaveClass("my-rating");
  });

  it("highlights items up to the default value", () => {
    const { container } = render(RatingGroup, { count: 5, defaultValue: 2 });
    const items = container.querySelectorAll("[data-part='item']");
    expect(items[1]).toHaveAttribute("data-highlighted");
    expect(items[2]).not.toHaveAttribute("data-highlighted");
  });

  it("exposes base parts and variants", () => {
    expect(RatingGroupLabel).toBeDefined();
    expect(RatingGroupBase).toHaveProperty("Root");
    expect(RatingGroupBase).toHaveProperty("Item");
    expect(typeof ratingGroupVariants).toBe("function");
  });
});
