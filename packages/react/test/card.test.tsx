import { createRef } from "react";
import { render } from "@testing-library/react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  cardVariants,
} from "../src/card";

describe("Card", () => {
  it("renders full card composition with slot classes", () => {
    const rootRef = createRef<HTMLDivElement>();
    const { getByText, getByTestId } = render(
      <Card ref={rootRef} data-testid="card" className="my-card">
        <CardHeader>
          <CardTitle>Title</CardTitle>
          <CardDescription>Desc</CardDescription>
        </CardHeader>
        <CardContent>Body</CardContent>
        <CardFooter>Footer</CardFooter>
      </Card>,
    );
    const root = getByTestId("card");
    expect(rootRef.current).toBe(root);
    expect(root).toHaveClass("my-card");
    expect(root.className).toContain("rounded-xl");
    expect(getByText("Title").tagName).toBe("H3");
    expect(getByText("Desc").tagName).toBe("P");
    expect(getByText("Body")).toBeInTheDocument();
    expect(getByText("Footer")).toBeInTheDocument();
  });

  it("exports cardVariants", () => {
    expect(typeof cardVariants).toBe("function");
  });
});
