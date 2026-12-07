import { defineComponent, h } from "vue";
import { render } from "@testing-library/vue";
import {
  SegmentGroup,
  SegmentGroupItem,
  SegmentGroupBase,
  segmentGroupVariants,
} from "../src/segment-group";

describe("SegmentGroup", () => {
  it("renders items and checks the default value", () => {
    const Example = defineComponent({
      setup: () => () =>
        h(SegmentGroup, { defaultValue: "React", class: "my-segment" }, () => [
          h(SegmentGroupItem, { value: "React" }, () => "React"),
          h(SegmentGroupItem, { value: "Vue" }, () => "Vue"),
        ]),
    });
    const { getByText, container } = render(Example);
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
    const Example = defineComponent({
      setup: () => () =>
        h(SegmentGroup, { defaultValue: "React", variant: "outline" }, () => [
          h(SegmentGroupItem, { value: "React" }, () => "React"),
        ]),
    });
    const { container } = render(Example);
    expect(container.querySelector("[data-part='root']")).toHaveClass("border");
  });

  it("exposes base parts and variants", () => {
    expect(SegmentGroupBase).toHaveProperty("Root");
    expect(SegmentGroupBase).toHaveProperty("Indicator");
    expect(typeof segmentGroupVariants).toBe("function");
  });
});
