import { render } from "@testing-library/vue";
import { TagsInput, TagsInputBase, tagsInputVariants } from "../src/tags-input";

describe("TagsInput", () => {
  it("renders label and default tags", () => {
    const { getByText } = render(TagsInput, {
      props: { label: "Frameworks" },
      attrs: { defaultValue: ["Vue", "Solid"] },
    });
    expect(getByText("Frameworks")).toBeInTheDocument();
    expect(getByText("Vue")).toBeInTheDocument();
    expect(getByText("Solid")).toBeInTheDocument();
  });

  it("applies class to root", () => {
    const { container } = render(TagsInput, { attrs: { class: "my-tags" } });
    expect(container.querySelector(".my-tags")).not.toBeNull();
  });

  it("exposes base parts and variants", () => {
    expect(TagsInputBase).toHaveProperty("Root");
    expect(TagsInputBase).toHaveProperty("Item");
    expect(typeof tagsInputVariants).toBe("function");
  });
});
