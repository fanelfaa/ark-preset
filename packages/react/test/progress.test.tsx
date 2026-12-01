import { createRef } from "react";
import { render } from "@testing-library/react";
import {
  Progress,
  ProgressRootProvider,
  ProgressLabel,
  ProgressTrack,
  ProgressValueText,
  ProgressBase,
  progressVariants,
} from "../src/progress";

describe("Progress", () => {
  it("renders determinate progress with label, track, range, and value text", () => {
    const rootRef = createRef<HTMLDivElement>();
    const { getByRole, getByText } = render(
      <Progress ref={rootRef} value={65} className="my-progress">
        <ProgressLabel>Loading</ProgressLabel>
        <ProgressTrack />
        <ProgressValueText />
      </Progress>,
    );

    const progressbar = getByRole("progressbar");
    expect(rootRef.current).toHaveClass("my-progress");
    expect(progressbar).toHaveAttribute("aria-valuenow", "65");
    expect(getByText("Loading")).toBeInTheDocument();
    expect(getByText("65%")).toBeInTheDocument();
    expect(progressbar.querySelector('[data-part="range"]')).toBeInTheDocument();
  });

  it("renders indeterminate progress when value is omitted", () => {
    const { getByRole } = render(
      <Progress value={null}>
        <ProgressLabel>Loading...</ProgressLabel>
        <ProgressTrack />
      </Progress>,
    );

    const progressbar = getByRole("progressbar");
    expect(progressbar.querySelector("[data-state=indeterminate]")).toBeInTheDocument();
  });

  it("exposes ProgressRootProvider, ProgressBase parts, and progressVariants", () => {
    expect(ProgressRootProvider).toBeDefined();
    expect(ProgressBase).toHaveProperty("Root");
    expect(ProgressBase).toHaveProperty("RootProvider");
    expect(ProgressBase).toHaveProperty("Label");
    expect(ProgressBase).toHaveProperty("Track");
    expect(ProgressBase).toHaveProperty("Range");
    expect(ProgressBase).toHaveProperty("ValueText");
    expect(ProgressBase).toHaveProperty("View");
    expect(ProgressBase).toHaveProperty("Circle");
    expect(ProgressBase).toHaveProperty("CircleRange");
    expect(ProgressBase).toHaveProperty("CircleTrack");
    expect(typeof progressVariants).toBe("function");
  });
});
