import { render } from "@testing-library/svelte";
import { RadioGroupBase, radioGroupVariants } from "../src/radio-group";
import RadioGroupExample from "./fixtures/radio-group-example.svelte";

describe("RadioGroup", () => {
  it("renders items and checks the default value", () => {
    const { getByText, container } = render(RadioGroupExample, {
      defaultValue: "1",
      class: "my-radio",
    });
    expect(getByText("One")).toBeInTheDocument();
    expect(getByText("Two")).toBeInTheDocument();
    expect(container.querySelector('[data-part="root"]')).toHaveClass("my-radio");
    expect(container.querySelectorAll('input[type="radio"]')).toHaveLength(2);
    expect(container.querySelector('input[value="1"]')).toBeChecked();
  });

  it("disables an item", () => {
    const { container } = render(RadioGroupExample, { disabled: true });
    expect(container.querySelector('input[value="1"]')).toBeDisabled();
  });

  it("exposes base parts and variants", () => {
    expect(RadioGroupBase).toHaveProperty("Root");
    expect(RadioGroupBase).toHaveProperty("Item");
    expect(typeof radioGroupVariants).toBe("function");
  });
});
