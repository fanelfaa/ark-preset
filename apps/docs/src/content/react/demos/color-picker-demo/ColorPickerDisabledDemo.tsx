/** @jsxImportSource react */
import { ColorPicker } from "@ark-preset/react";

export default function ColorPickerDisabledDemo() {
  return <ColorPicker disabled label="Color" presets={["#ff0000", "#00ff00", "#0000ff"]} />;
}
