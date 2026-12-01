import { createRef } from "react";
import { render } from "@testing-library/react";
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
  it("renders full table composition with ref and slot classes", () => {
    const tableRef = createRef<HTMLTableElement>();
    const { getByRole, getByText } = render(
      <Table ref={tableRef} className="my-table">
        <TableCaption>Invoices</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Invoice</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>INV001</TableCell>
            <TableCell className="text-right">$250.00</TableCell>
          </TableRow>
        </TableBody>
      </Table>,
    );

    const table = getByRole("table");
    expect(tableRef.current).toBe(table);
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
