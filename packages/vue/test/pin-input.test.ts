import { defineComponent, h } from "vue";
import { render } from "@testing-library/vue";
import {
  PinInput,
  PinInputControl,
  PinInputInput,
  PinInputLabel,
  PinInputBase,
  pinInputVariants,
} from "../src/pin-input";

describe("PinInput", () => {
  it("renders label and one input per index", () => {
    const Example = defineComponent({
      setup: () => () =>
        h(PinInput, { class: "my-pin" }, () => [
          h(PinInputLabel, null, () => "Code"),
          h(PinInputControl, null, () =>
            [0, 1, 2, 3].map((i) => h(PinInputInput, { key: i, index: i })),
          ),
        ]),
    });
    const { getByText, container } = render(Example);
    expect(getByText("Code")).toBeInTheDocument();
    expect(container.querySelectorAll("input[data-part='input']")).toHaveLength(4);
    expect(container.firstElementChild).toHaveClass("my-pin");
  });

  it("exposes base parts and variants", () => {
    expect(PinInputBase).toHaveProperty("Root");
    expect(PinInputBase).toHaveProperty("HiddenInput");
    expect(typeof pinInputVariants).toBe("function");
  });
});
