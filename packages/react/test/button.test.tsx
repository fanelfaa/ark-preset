import { createRef } from "react";
import { render, fireEvent } from "@testing-library/react";
import { Button, buttonVariants } from "../src/button";

describe("Button", () => {
  it("renders children", () => {
    const { getByText } = render(<Button>Click me</Button>);
    expect(getByText("Click me")).toBeInTheDocument();
  });

  it("applies default and custom variant/size classes", () => {
    const { getByRole, rerender } = render(<Button>Default</Button>);
    const btn = getByRole("button");
    expect(btn.className).toContain("bg-primary");
    expect(btn.className).toContain("h-8");

    rerender(
      <Button variant="destructive" size="lg">
        Delete
      </Button>,
    );
    expect(getByRole("button").className).toContain("bg-destructive");
    expect(getByRole("button").className).toContain("h-10");
  });

  it("merges custom className", () => {
    const { getByRole } = render(<Button className="my-btn">Custom</Button>);
    expect(getByRole("button")).toHaveClass("my-btn");
  });

  it("forwards React 19 ref as a prop", () => {
    const ref = createRef<HTMLButtonElement>();
    const { getByRole } = render(<Button ref={ref}>Ref</Button>);
    expect(ref.current).toBe(getByRole("button"));
  });

  it("handles disabled state and click events", () => {
    const onClick = vi.fn();
    const { getByRole, rerender } = render(<Button onClick={onClick}>Click</Button>);
    fireEvent.click(getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(1);

    rerender(
      <Button disabled onClick={onClick}>
        Disabled
      </Button>,
    );
    expect(getByRole("button")).toBeDisabled();
    fireEvent.click(getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("supports asChild polymorphism", () => {
    const { getByRole } = render(
      <Button asChild>
        <a href="/docs">Docs</a>
      </Button>,
    );
    const link = getByRole("link", { name: "Docs" });
    expect(link).toHaveAttribute("href", "/docs");
    expect(link.className).toContain("inline-flex");
  });

  it("exports buttonVariants", () => {
    expect(typeof buttonVariants).toBe("function");
  });
});
