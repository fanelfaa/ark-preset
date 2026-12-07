import { defineComponent, h } from "vue";
import { render } from "@testing-library/vue";
import { RadioGroup, RadioGroupItem, RadioGroupBase, radioGroupVariants } from "../src/radio-group";

describe("RadioGroup", () => {
  it("renders items and checks the default value", () => {
    const Example = defineComponent({
      setup: () => () =>
        h(RadioGroup, { defaultValue: "1", class: "my-radio" }, () => [
          h(RadioGroupItem, { value: "1" }, () => "One"),
          h(RadioGroupItem, { value: "2" }, () => "Two"),
        ]),
    });
    const { getByText, container } = render(Example);
    expect(getByText("One")).toBeInTheDocument();
    expect(getByText("Two")).toBeInTheDocument();
    expect(container.querySelector('[data-part="root"]')).toHaveClass("my-radio");
    expect(container.querySelectorAll('input[type="radio"]')).toHaveLength(2);
    expect(container.querySelector('input[value="1"]')).toBeChecked();
  });

  it("disables an item", () => {
    const Example = defineComponent({
      setup: () => () =>
        h(RadioGroup, null, () => [h(RadioGroupItem, { value: "1", disabled: true }, () => "One")]),
    });
    const { container } = render(Example);
    expect(container.querySelector('input[value="1"]')).toBeDisabled();
  });

  it("exposes base parts and variants", () => {
    expect(RadioGroupBase).toHaveProperty("Root");
    expect(RadioGroupBase).toHaveProperty("Item");
    expect(typeof radioGroupVariants).toBe("function");
  });
});
