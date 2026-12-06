/** @jsxImportSource react */
import { useDialog, type UseDialogReturn } from "@ark-ui/react/dialog";
import {
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogCancel,
  AlertDialogAction,
  AlertDialogBase,
} from "@ark-preset/react";
import { Button } from "@ark-preset/react";
import { useState } from "react";

interface DeleteAlertDialogProps {
  dialog: UseDialogReturn;
  title: string;
  description: string;
  onDelete: () => void;
}

function DeleteAlertDialog(props: DeleteAlertDialogProps) {
  return (
    <AlertDialogBase.RootProvider value={props.dialog}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{props.title}</AlertDialogTitle>
          <AlertDialogDescription>{props.description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel variant="outline">Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={() => props.onDelete()}>
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialogBase.RootProvider>
  );
}

export default function AlertDialogDeleteDemo() {
  const dialog = useDialog({ defaultOpen: false });
  const [deleted, setDeleted] = useState(false);

  const handleDelete = () => {
    dialog.setOpen(false);
    setDeleted(true);
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">Open: {JSON.stringify(dialog.open)}</p>

      <Button onClick={() => dialog.setOpen(true)} variant="destructive" disabled={deleted}>
        {deleted ? "Account Deleted" : "Delete Account"}
      </Button>

      {deleted && <p className="text-sm text-destructive">Account has been deleted. (Demo only)</p>}

      <DeleteAlertDialog
        dialog={dialog}
        title="Delete Account"
        description="This will permanently delete your account and remove your data from our servers."
        onDelete={handleDelete}
      />
    </div>
  );
}
