import { render } from "@testing-library/svelte";
import { TagsInput, TagsInputBase, tagsInputVariants } from "../src/tags-input";

describe("TagsInput", () => {
  it("renders label and default tags", () => {
    const { getByText } = render(TagsInput, {
      label: "Frameworks",
      defaultValue: ["Svelte", "Solid"],
    });
    expect(getByText("Frameworks")).toBeInTheDocument();
    expect(getByText("Svelte")).toBeInTheDocument();
    expect(getByText("Solid")).toBeInTheDocument();
  });

  it("applies class to root", () => {
    const { container } = render(TagsInput, { class: "my-tags" });
    expect(container.querySelector(".my-tags")).not.toBeNull();
  });

  it("exposes base parts and variants", () => {
    expect(TagsInputBase).toHaveProperty("Root");
    expect(TagsInputBase).toHaveProperty("Item");
    expect(typeof tagsInputVariants).toBe("function");
  });
});
