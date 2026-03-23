"use client";

import { deleteJob } from "@/actions/jobActions";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useAuth } from "@clerk/nextjs";
import { Trash } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function JobActionBtns({
  jobId,
  ownerId,
}: {
  jobId: string;
  ownerId: string;
}) {
  const [isDeleting, setIsDeleting] = useState(false);
  const { isSignedIn, userId } = useAuth();
  const [open, setOpen] = useState(false);
  const router = useRouter();

  if (!isSignedIn || !userId || userId !== ownerId) {
    return null;
  }

  async function onDelete() {
    try {
      setIsDeleting(true);
      const response = await deleteJob(jobId);

      if (response.success) {
        toast.success("Job deleted successfully.");
        setOpen(false);
        router.refresh();
      } else {
        toast.error(response.error || "Failed to delete job.");
      }
    } catch (error) {
      console.log("Delete failed: ", error);
      toast.error("Unexpected error. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div className="absolute right-2 top-2 z-50">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="h-9 w-9 bg-background hover:bg-muted border-muted"
          >
            <Trash className="h-4 w-4 text-muted-foreground" />
          </Button>
        </DialogTrigger>

        <DialogContent>
          <DialogHeader>
            <DialogTitle>Are you absolutely sure?</DialogTitle>
            <DialogDescription>
              This action cannot be undone. This will permanently delete this
              job posting.
            </DialogDescription>
          </DialogHeader>

          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>

            <Button
              disabled={isDeleting}
              variant="destructive"
              onClick={onDelete}
            >
              {isDeleting ? "Deleting..." : "Yes, Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}