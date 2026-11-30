/** @jsxImportSource react */
import { useState } from "react";
import { Checkbox, CheckboxLabel } from "@ark-preset/react";

export default function CheckboxIndeterminateDemo() {
  const [checked, setChecked] = useState<boolean | "indeterminate">("indeterminate");
  return (
    <Checkbox checked={checked} onCheckedChange={(d) => setChecked(d.checked)}>
      <CheckboxLabel>Indeterminate ({String(checked)})</CheckboxLabel>
    </Checkbox>
  );
}
