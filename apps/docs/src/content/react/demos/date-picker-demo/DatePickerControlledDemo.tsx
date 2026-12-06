/** @jsxImportSource react */
import { useState } from "react";
import { DatePicker } from "@ark-preset/react";
import type { DateValue } from "@ark-ui/react/date-picker";

export default function DatePickerControlledDemo() {
  const [value, setValue] = useState<DateValue[]>([]);

  return (
    <DatePicker
      label="Select date"
      value={value}
      onValueChange={(details) => setValue(details.value)}
    />
  );
}
