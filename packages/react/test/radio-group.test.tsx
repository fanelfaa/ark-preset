import { render } from "@testing-library/react";
import { RadioGroup, RadioGroupItem, RadioGroupBase, radioGroupVariants } from "../src/radio-group";

describe("RadioGroup", () => {
  it("renders items and checks the default value", () => {
    const { getByText, container } = render(
      <RadioGroup defaultValue="1" className="my-radio">
        <RadioGroupItem value="1">One</RadioGroupItem>
        <RadioGroupItem value="2">Two</RadioGroupItem>
      </RadioGroup>,
    );
    expect(getByText("One")).toBeInTheDocument();
    expect(getByText("Two")).toBeInTheDocument();
    expect(container.querySelector('[data-part="root"]')).toHaveClass("my-radio");
    expect(container.querySelectorAll('input[type="radio"]')).toHaveLength(2);
    expect(container.querySelector('input[value="1"]')).toBeChecked();
  });

  it("disables an item", () => {
    const { container } = render(
      <RadioGroup>
        <RadioGroupItem value="1" disabled>
          One
        </RadioGroupItem>
      </RadioGroup>,
    );
    expect(container.querySelector('input[value="1"]')).toBeDisabled();
  });

  it("exposes base parts and variants", () => {
    expect(RadioGroupBase).toHaveProperty("Root");
    expect(RadioGroupBase).toHaveProperty("Item");
    expect(typeof radioGroupVariants).toBe("function");
  });
});
