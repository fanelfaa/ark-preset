import { render } from "@testing-library/react";
import { TagsInput, TagsInputBase, tagsInputVariants } from "../src/tags-input";

describe("TagsInput", () => {
  it("renders label and default tags", () => {
    const { getByText } = render(
      <TagsInput defaultValue={["React", "Solid"]} label="Frameworks" />,
    );
    expect(getByText("Frameworks")).toBeInTheDocument();
    expect(getByText("React")).toBeInTheDocument();
    expect(getByText("Solid")).toBeInTheDocument();
  });

  it("applies className to root", () => {
    const { container } = render(<TagsInput className="my-tags" />);
    expect(container.querySelector(".my-tags")).not.toBeNull();
  });

  it("exposes base parts and variants", () => {
    expect(TagsInputBase).toHaveProperty("Root");
    expect(TagsInputBase).toHaveProperty("Item");
    expect(typeof tagsInputVariants).toBe("function");
  });
});
