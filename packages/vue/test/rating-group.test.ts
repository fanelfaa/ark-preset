import { defineComponent, h } from "vue";
import { render } from "@testing-library/vue";
import {
  RatingGroup,
  RatingGroupLabel,
  RatingGroupBase,
  ratingGroupVariants,
} from "../src/rating-group";

function makeExample(rootProps: Record<string, unknown>, withLabel = false) {
  return defineComponent({
    setup: () => () =>
      h(RatingGroup, rootProps, () =>
        withLabel ? [h(RatingGroupLabel, null, () => "Rate this")] : [],
      ),
  });
}

describe("RatingGroup", () => {
  it("renders one item per count and the label", () => {
    const { getByText, container } = render(
      makeExample({ count: 5, defaultValue: 3, class: "my-rating" }, true),
    );
    expect(getByText("Rate this")).toBeInTheDocument();
    expect(container.querySelectorAll("[data-part='item']")).toHaveLength(5);
    expect(container.querySelector("[data-part='root']")).toHaveClass("my-rating");
  });

  it("highlights items up to the default value", () => {
    const { container } = render(makeExample({ count: 5, defaultValue: 2 }));
    const items = container.querySelectorAll("[data-part='item']");
    expect(items[1]).toHaveAttribute("data-highlighted");
    expect(items[2]).not.toHaveAttribute("data-highlighted");
  });

  it("exposes base parts and variants", () => {
    expect(RatingGroupBase).toHaveProperty("Root");
    expect(RatingGroupBase).toHaveProperty("Item");
    expect(typeof ratingGroupVariants).toBe("function");
  });
});
