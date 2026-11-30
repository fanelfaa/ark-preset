/** @jsxImportSource react */
import { Input } from "@ark-preset/react";

export default function InputErrorDemo() {
  return (
    <div className="w-full max-w-sm space-y-4">
      <Input label="Username" description="Choose a unique public handle." placeholder="fandi" />
      <Input label="Password" type="password" error="Password must be at least 8 characters." />
    </div>
  );
}
