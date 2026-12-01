/** @jsxImportSource react */
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogCloseTrigger,
  Button,
  Input,
} from "@ark-preset/react";

export default function DialogFormDemo() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Add User</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add New User</DialogTitle>
          <DialogDescription>Enter the details for the new user below.</DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <Input label="Name" placeholder="John Doe" />
          <Input label="Username" placeholder="@johndoe" />
        </div>
        <DialogFooter>
          <DialogCloseTrigger variant="outline">Cancel</DialogCloseTrigger>
          <Button>Save User</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
