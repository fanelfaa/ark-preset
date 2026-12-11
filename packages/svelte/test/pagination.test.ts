import { render } from "@testing-library/svelte";
import { PaginationBase, paginationVariants } from "../src/pagination";
import PaginationExample from "./fixtures/pagination-example.svelte";

describe("Pagination", () => {
  it("renders page items and marks the current page", () => {
    const { getByText } = render(PaginationExample, { count: 50, pageSize: 10, defaultPage: 2 });
    expect(getByText("Prev")).toBeInTheDocument();
    expect(getByText("Next")).toBeInTheDocument();
    expect(getByText("2")).toHaveAttribute("aria-current", "page");
    expect(getByText("1")).not.toHaveAttribute("aria-current");
  });

  it("applies the custom class to the root", () => {
    const { container } = render(PaginationExample, {
      count: 20,
      pageSize: 10,
      class: "my-pagination",
    });
    expect(container.querySelector('[data-part="root"]')).toHaveClass("my-pagination");
  });

  it("exposes base parts and variants", () => {
    expect(PaginationBase).toHaveProperty("Root");
    expect(PaginationBase).toHaveProperty("Item");
    expect(typeof paginationVariants).toBe("function");
  });
});
