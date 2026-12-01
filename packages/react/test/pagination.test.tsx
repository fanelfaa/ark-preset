import { render } from "@testing-library/react";
import {
  Pagination,
  PaginationPageList,
  PaginationPrevTrigger,
  PaginationNextTrigger,
  PaginationBase,
  paginationVariants,
} from "../src/pagination";

describe("Pagination", () => {
  it("renders page items and marks the current page", () => {
    const { getByText } = render(
      <Pagination count={50} pageSize={10} defaultPage={2} className="my-pagination">
        <PaginationPrevTrigger>Prev</PaginationPrevTrigger>
        <PaginationPageList />
        <PaginationNextTrigger>Next</PaginationNextTrigger>
      </Pagination>,
    );
    expect(getByText("Prev")).toBeInTheDocument();
    expect(getByText("Next")).toBeInTheDocument();
    expect(getByText("2")).toHaveAttribute("aria-current", "page");
    expect(getByText("1")).not.toHaveAttribute("aria-current");
  });

  it("applies the custom class to the root", () => {
    const { container } = render(
      <Pagination count={20} pageSize={10} className="my-pagination">
        <PaginationPageList />
      </Pagination>,
    );
    expect(container.querySelector('[data-part="root"]')).toHaveClass("my-pagination");
  });

  it("exposes base parts and variants", () => {
    expect(PaginationBase).toHaveProperty("Root");
    expect(PaginationBase).toHaveProperty("Item");
    expect(typeof paginationVariants).toBe("function");
  });
});
