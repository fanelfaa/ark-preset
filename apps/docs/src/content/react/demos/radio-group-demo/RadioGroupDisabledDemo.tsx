/** @jsxImportSource react */
import { RadioGroup, RadioGroupItem } from "@ark-preset/react";

const paymentMethods = [
  { value: "1", label: "Credit Card" },
  { value: "2", label: "Paypal" },
  { value: "3", label: "Debit", disabled: true },
];

export default function RadioGroupDisabledDemo() {
  return (
    <div>
      <RadioGroup defaultValue="1" orientation="horizontal">
        {paymentMethods.map((method) => (
          <RadioGroupItem key={method.value} value={method.value} disabled={method.disabled}>
            {method.label}
          </RadioGroupItem>
        ))}
      </RadioGroup>
    </div>
  );
}
