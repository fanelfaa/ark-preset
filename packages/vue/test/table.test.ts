import { defineComponent, h } from "vue";
import { render } from "@testing-library/vue";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
  tableVariants,
} from "../src/table";

describe("Table", () => {
  it("renders full table composition with slot classes", () => {
    const Example = defineComponent({
      setup: () => () =>
        h(Table, { class: "my-table" }, () => [
          h(TableCaption, null, () => "Invoices"),
          h(TableHeader, null, () =>
            h(TableRow, null, () => [
              h(TableHead, null, () => "Invoice"),
              h(TableHead, { class: "text-right" }, () => "Amount"),
            ]),
          ),
          h(TableBody, null, () =>
            h(TableRow, null, () => [
              h(TableCell, null, () => "INV001"),
              h(TableCell, { class: "text-right" }, () => "$250.00"),
            ]),
          ),
        ]),
    });
    const { getByRole, getByText } = render(Example);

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
