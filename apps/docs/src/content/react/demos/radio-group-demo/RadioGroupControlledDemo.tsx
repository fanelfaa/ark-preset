/** @jsxImportSource react */
import { useState } from "react";
import { RadioGroup, RadioGroupItem } from "@ark-preset/react";

const paymentMethods = [
  { value: "1", label: "Credit Card" },
  { value: "2", label: "Paypal" },
  { value: "3", label: "Debit" },
];

export default function RadioGroupControlledDemo() {
  const [value, setValue] = useState("1");
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">Selected: {value}</p>
      <RadioGroup
        value={value}
        onValueChange={(e) => setValue(e.value || "1")}
        orientation="horizontal"
      >
        {paymentMethods.map((method) => (
          <RadioGroupItem key={method.value} value={method.value}>
            {method.label}
          </RadioGroupItem>
        ))}
      </RadioGroup>
    </div>
  );
}
