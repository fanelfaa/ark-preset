/** @jsxImportSource react */
import { Checkbox, CheckboxLabel } from "@ark-preset/react";

export default function CheckboxIndeterminateDemo() {
  return (
    <Checkbox checked="indeterminate">
      <CheckboxLabel>Accept terms</CheckboxLabel>
    </Checkbox>
  );
}
