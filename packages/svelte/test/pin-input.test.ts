import { render } from "@testing-library/svelte";
import { PinInputBase, pinInputVariants } from "../src/pin-input";
import PinInputExample from "./fixtures/pin-input-example.svelte";

describe("PinInput", () => {
  it("renders label and one input per index", () => {
    const { getByText, container } = render(PinInputExample, { class: "my-pin" });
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
