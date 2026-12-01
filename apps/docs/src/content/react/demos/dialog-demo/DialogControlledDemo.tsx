/** @jsxImportSource react */
import { useState } from "react";
import { Dialog, DialogTrigger, DialogContent, DialogTitle, Button } from "@ark-preset/react";

export default function DialogControlledDemo() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex items-center gap-4">
      <Button onClick={() => setOpen(true)}>Open Dialog</Button>
      <Dialog open={open} onOpenChange={(e) => setOpen(e.open)}>
        <DialogTrigger>Trigger</DialogTrigger>
        <DialogContent>
          <DialogTitle>Controlled Dialog</DialogTitle>
        </DialogContent>
      </Dialog>
    </div>
  );
}
