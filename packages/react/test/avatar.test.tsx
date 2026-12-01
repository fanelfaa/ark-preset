import { render } from "@testing-library/react";
import { Avatar, AvatarFallback, AvatarImage, AvatarBase } from "../src/avatar";

describe("Avatar", () => {
  it("shows fallback when the image has not loaded", () => {
    const { getByText } = render(
      <Avatar className="my-avatar">
        <AvatarFallback>JD</AvatarFallback>
        <AvatarImage src="https://example.com/a.png" alt="John" />
      </Avatar>,
    );
    expect(getByText("JD")).toBeInTheDocument();
  });

  it("exposes base parts", () => {
    expect(AvatarBase).toHaveProperty("Root");
    expect(AvatarBase).toHaveProperty("Fallback");
    expect(AvatarBase).toHaveProperty("Image");
  });
});
