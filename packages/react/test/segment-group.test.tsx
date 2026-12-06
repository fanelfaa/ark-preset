import { render } from "@testing-library/react";
import {
  SegmentGroup,
  SegmentGroupItem,
  SegmentGroupBase,
  segmentGroupVariants,
} from "../src/segment-group";

describe("SegmentGroup", () => {
  it("renders items and checks the default value", () => {
    const { getByText, container } = render(
      <SegmentGroup defaultValue="React" className="my-segment">
        <SegmentGroupItem value="React">React</SegmentGroupItem>
        <SegmentGroupItem value="Vue">Vue</SegmentGroupItem>
      </SegmentGroup>,
    );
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

  it("exposes base parts and variants", () => {
    expect(SegmentGroupBase).toHaveProperty("Root");
    expect(SegmentGroupBase).toHaveProperty("Indicator");
    expect(typeof segmentGroupVariants).toBe("function");
  });
});
