import { render } from "@testing-library/svelte";
import { SegmentGroupBase, segmentGroupVariants } from "../src/segment-group";
import Example from "./fixtures/segment-group-example.svelte";

describe("SegmentGroup", () => {
  it("renders items and checks the default value", () => {
    const { getByText, container } = render(Example, { class: "my-segment" });
    expect(getByText("React").closest("[data-part='item']")).toHaveAttribute(
      "data-state",
      "checked",
    );
    expect(getByText("Vue").closest("[data-part='item']")).toHaveAttribute(
      "data-state",
      "unchecked",
    );
    expect(container.querySelector("[data-part='root']")).toHaveClass("my-segment");
  });

  it("applies the root variant to items through context", () => {
    const { container } = render(Example, { variant: "outline" });
    expect(container.querySelector("[data-part='root']")).toHaveClass("border");
  });

  it("exposes base parts and variants", () => {
    expect(SegmentGroupBase).toHaveProperty("Root");
    expect(SegmentGroupBase).toHaveProperty("Indicator");
    expect(typeof segmentGroupVariants).toBe("function");
  });
});
