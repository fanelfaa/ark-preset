import { render } from "@testing-library/vue";
import { PasswordInput, PasswordInputBase, passwordInputVariants } from "../src/password-input";

describe("PasswordInput", () => {
  it("renders label, input with placeholder and visibility trigger", () => {
    const { getByText, getByPlaceholderText, container } = render(PasswordInput, {
      props: { label: "Password" },
      attrs: { placeholder: "Enter password", class: "my-root" },
    });
    expect(getByText("Password")).toBeInTheDocument();
    expect(getByPlaceholderText("Enter password")).toHaveAttribute("type", "password");
    expect(container.querySelector("button")).toBeInTheDocument();
    expect(container.firstElementChild).toHaveClass("my-root");
  });

  it("exposes base parts and variants", () => {
    expect(PasswordInputBase).toHaveProperty("Root");
    expect(PasswordInputBase).toHaveProperty("VisibilityTrigger");
    expect(typeof passwordInputVariants).toBe("function");
  });
});
