import { defineComponent, h } from "vue";
import { render } from "@testing-library/vue";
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
    const Example = defineComponent({
      setup: () => () =>
        h(Pagination, { count: 50, pageSize: 10, defaultPage: 2, class: "my-pagination" }, () => [
          h(PaginationPrevTrigger, null, () => "Prev"),
          h(PaginationPageList),
          h(PaginationNextTrigger, null, () => "Next"),
        ]),
    });
    const { getByText } = render(Example);
    expect(getByText("Prev")).toBeInTheDocument();
    expect(getByText("Next")).toBeInTheDocument();
    expect(getByText("2")).toHaveAttribute("aria-current", "page");
    expect(getByText("1")).not.toHaveAttribute("aria-current");
  });

  it("applies the custom class to the root", () => {
    const Example = defineComponent({
      setup: () => () =>
        h(Pagination, { count: 20, pageSize: 10, class: "my-pagination" }, () =>
          h(PaginationPageList),
        ),
    });
    const { container } = render(Example);
    expect(container.querySelector('[data-part="root"]')).toHaveClass("my-pagination");
  });

  it("exposes base parts and variants", () => {
    expect(PaginationBase).toHaveProperty("Root");
    expect(PaginationBase).toHaveProperty("Item");
    expect(typeof paginationVariants).toBe("function");
  });
});
