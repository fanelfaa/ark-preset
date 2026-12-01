import { render } from "@testing-library/react";
import { AspectRatio } from "../src/aspect-ratio";

describe("AspectRatio", () => {
  it("sets padding from ratio and renders children", () => {
    const { getByText, container } = render(
      <AspectRatio ratio={2}>
        <span>content</span>
      </AspectRatio>,
    );
    expect(getByText("content")).toBeInTheDocument();
    expect((container.firstChild as HTMLElement).style.paddingBottom).toBe("50%");
  });
});
