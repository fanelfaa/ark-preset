import { createRef } from "react";
import { render, fireEvent } from "@testing-library/react";
import { Input, InputBase, inputVariants } from "../src/input";

describe("Input", () => {
  it("renders label, input, and description", () => {
    const { getByLabelText, getByText } = render(
      <Input label="Email" description="We will never share it." placeholder="you@example.com" />,
    );
    const field = getByLabelText("Email");
    expect(field).toHaveAttribute("placeholder", "you@example.com");
    expect(getByText("We will never share it.")).toBeInTheDocument();
  });

  it("shows error text and hides description when error is provided", () => {
    const { getByText, queryByText, getByRole } = render(
      <Input label="Email" description="Helper" error="Invalid email" />,
    );
    expect(getByText("Invalid email")).toBeInTheDocument();
    expect(queryByText("Helper")).not.toBeInTheDocument();
    expect(getByRole("textbox")).toHaveAttribute("aria-invalid", "true");
    expect(getByRole("textbox").className).toContain("border-destructive");
  });

  it("forwards ref and handles onChange", () => {
    const ref = createRef<HTMLInputElement>();
    const onChange = vi.fn();
    const { getByRole } = render(<Input ref={ref} onChange={onChange} />);
    const input = getByRole("textbox");
    expect(ref.current).toBe(input);
    fireEvent.change(input, { target: { value: "hello" } });
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(input).toHaveValue("hello");
  });

  it("exports InputBase parts and inputVariants", () => {
    expect(InputBase).toHaveProperty("Root");
    expect(InputBase).toHaveProperty("Label");
    expect(InputBase).toHaveProperty("Field");
    expect(InputBase).toHaveProperty("Description");
    expect(InputBase).toHaveProperty("ErrorText");
    expect(typeof inputVariants).toBe("function");
  });
});
