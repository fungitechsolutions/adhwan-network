import { Trash2Icon } from "lucide-react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import { useMutation } from "@tanstack/react-query";
import { DeleteSponsorshipInputType } from "@/types/sponsorship/sponsorship.types";
import { toast } from "sonner";
import { deleteSponsorship } from "@/actions/sponsorship/sponsorship";
import { SponsorshipSelectType } from "@/db/schema";
import { SpinnerIcon } from "@phosphor-icons/react";

export function DeleteDialog({
  showDialog,
  setShowDialog,
  onSuccess,
  data,
}: {
  showDialog: boolean;
  setShowDialog: (showDialog: boolean) => void;
  onSuccess: (data: SponsorshipSelectType | null) => void;
  data: DeleteSponsorshipInputType;
}) {
  const { mutate, isPending, reset } = useMutation({
    mutationFn: (data: DeleteSponsorshipInputType) => deleteSponsorship(data),
    onSuccess: (result) => {
      if (!result.success) {
        toast.error(result.message);
        reset();
        return;
      }
      toast.success(result.message);
      onSuccess(null);
      setShowDialog(false);
      reset();
    },
    onError: (error) => {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong",
      );
      reset();
    },
  });
  return (
    <AlertDialog open={showDialog} onOpenChange={setShowDialog}>
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
            <Trash2Icon />
          </AlertDialogMedia>
          <AlertDialogTitle>Delete Inquiry?</AlertDialogTitle>
          <AlertDialogDescription>
            This will permanently delete this inquiry. Are you sure you want to
            delete this inquiry?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel variant="outline" disabled={isPending}>
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            onClick={() => mutate(data)}
            disabled={isPending}
          >
            {isPending ? (
              <>
                <SpinnerIcon className="animate-spin" />
                Deleting...
              </>
            ) : (
              <>
                <Trash2Icon />
                Delete
              </>
            )}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
