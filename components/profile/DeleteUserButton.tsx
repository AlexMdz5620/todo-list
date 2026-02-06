"use client";

import { useState } from "react";
import { useAction } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { Trash2 } from "lucide-react";
import { Button } from "../ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../ui/alert-dialog";
import { useClerk } from "@clerk/nextjs";
import { useRouter } from "next/navigation";

interface DeleteUserButtonProps {
  userId: Id<"users">;
  clerkUserId: string;
  userName?: string;
  variant?: "default" | "destructive" | "outline" | "ghost" | "link";
  isSelf?: boolean; // Para saber si el usuario se está borrando a sí mismo
}

export function DeleteUserButton({
  userId,
  clerkUserId,
  userName = "this user",
  variant = "destructive",
  isSelf = false,
}: DeleteUserButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const deleteUser = useAction(api.functions.user.adminDeleteUser);
  const { signOut } = useClerk();
  const router = useRouter();

  const handleDelete = async () => {
    try {
      setIsLoading(true);
      await deleteUser({ userId, clerkUserId });

      if (isSelf) {
        // Si es el mismo usuario, cerramos sesión y mandamos a home
        await signOut();
        router.push("/");
      }
    } catch (error) {
      console.error("Error deleting user:", error);
      alert("Failed to delete user. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          variant={variant}
          size={isSelf ? "default" : "sm"}
          disabled={isLoading}
        >
          <Trash2 className={`${isSelf ? "mr-2" : ""} h-4 w-4`} />
          {isSelf ? "Delete My Account" : "Delete"}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {isSelf ? "Are you absolutely sure?" : `Delete User: ${userName}`}
          </AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete the
            account and remove all associated data (todos, subscriptions) from
            our servers.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isLoading}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={(e) => {
              e.preventDefault(); // Evitamos que cierre el diálogo antes de terminar
              handleDelete();
            }}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            disabled={isLoading}
          >
            {isLoading ? "Deleting..." : "Confirm Delete"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
