import { ColorPicker } from "@ark-preset/solid";

export default function ColorPickerDisabledDemo() {
  return <ColorPicker disabled label="Color" presets={["#ff0000", "#00ff00", "#0000ff"]} />;
}
