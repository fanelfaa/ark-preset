import { render } from "@testing-library/react";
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
    const { getByText, container } = render(
      <PinInput className="my-pin">
        <PinInputLabel>Code</PinInputLabel>
        <PinInputControl>
          {[0, 1, 2, 3].map((i) => (
            <PinInputInput key={i} index={i} />
          ))}
        </PinInputControl>
      </PinInput>,
    );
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
