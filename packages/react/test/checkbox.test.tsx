import { createRef } from "react";
import { render, fireEvent, waitFor } from "@testing-library/react";
import {
  Checkbox,
  CheckboxLabel,
  CheckboxRootProvider,
  CheckboxBase,
  checkboxVariants,
} from "../src/checkbox";

describe("Checkbox", () => {
  it("renders with label and toggles checked state", async () => {
    const onCheckedChange = vi.fn();
    const { getByRole, getByText } = render(
      <Checkbox onCheckedChange={onCheckedChange}>
        <CheckboxLabel>Accept terms</CheckboxLabel>
      </Checkbox>,
    );
    expect(getByText("Accept terms")).toBeInTheDocument();
    const input = getByRole("checkbox");
    expect(input).not.toBeChecked();
    fireEvent.click(input);
    await waitFor(() => {
      expect(input).toBeChecked();
      expect(onCheckedChange).toHaveBeenCalledWith({ checked: true });
    });
  });

  it("supports indeterminate and disabled states", () => {
    const { getByRole } = render(
      <Checkbox checked="indeterminate" disabled>
        <CheckboxLabel>Select all</CheckboxLabel>
      </Checkbox>,
    );
    expect(getByRole("checkbox")).toBeDisabled();
  });

  it("forwards ref on root and exposes Base parts", () => {
    const ref = createRef<HTMLLabelElement>();
    render(
      <Checkbox ref={ref}>
        <CheckboxLabel>Ref Check</CheckboxLabel>
      </Checkbox>,
    );
    expect(ref.current).toBeInstanceOf(HTMLLabelElement);
    expect(CheckboxRootProvider).toBeDefined();
    expect(CheckboxBase).toHaveProperty("Root");
    expect(CheckboxBase).toHaveProperty("Control");
    expect(CheckboxBase).toHaveProperty("Label");
    expect(CheckboxBase).toHaveProperty("Indicator");
    expect(CheckboxBase).toHaveProperty("HiddenInput");
    expect(CheckboxBase).toHaveProperty("Group");
    expect(typeof checkboxVariants).toBe("function");
  });
});
