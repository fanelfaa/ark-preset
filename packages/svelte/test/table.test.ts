import { render } from "@testing-library/svelte";
import { tableVariants } from "../src/table";
import TableExample from "./fixtures/table-example.svelte";

describe("Table", () => {
  it("renders full table composition with slot classes", () => {
    const { getByRole, getByText } = render(TableExample);

    const table = getByRole("table");
    expect(table).toHaveClass("my-table");
    expect(table.className).toContain("w-full");
    expect(getByText("Invoices").tagName).toBe("CAPTION");
    expect(getByText("Invoice").tagName).toBe("TH");
    expect(getByText("Amount")).toHaveClass("text-right");
    expect(getByText("INV001").tagName).toBe("TD");
    expect(getByText("$250.00")).toHaveClass("text-right");
  });

  it("exports tableVariants", () => {
    expect(typeof tableVariants).toBe("function");
  });
});
