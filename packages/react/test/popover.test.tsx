import { render } from "@testing-library/react";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverTitle,
  PopoverDescription,
  PopoverBase,
  popoverVariants,
} from "../src/popover";

describe("Popover", () => {
  it("renders content when defaultOpen", () => {
    const { getByText, getByRole } = render(
      <Popover defaultOpen>
        <PopoverTrigger>Open</PopoverTrigger>
        <PopoverContent>
          <PopoverTitle>Title</PopoverTitle>
          <PopoverDescription>Description</PopoverDescription>
        </PopoverContent>
      </Popover>,
    );
    expect(getByText("Title")).toBeInTheDocument();
    expect(getByText("Description")).toBeInTheDocument();
    expect(getByRole("button", { name: "Close" })).toBeInTheDocument();
  });

  it("does not render content when closed", () => {
    const { queryByText } = render(
      <Popover>
        <PopoverTrigger>Open</PopoverTrigger>
        <PopoverContent>
          <PopoverTitle>Title</PopoverTitle>
        </PopoverContent>
      </Popover>,
    );
    expect(queryByText("Title")).not.toBeVisible();
  });

  it("exposes base parts and variants", () => {
    expect(PopoverBase).toHaveProperty("Root");
    expect(PopoverBase).toHaveProperty("Content");
    expect(typeof popoverVariants).toBe("function");
  });
});
