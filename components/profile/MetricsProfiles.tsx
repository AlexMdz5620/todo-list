"use client";

import { api } from "@/convex/_generated/api";
import { useQuery } from "convex/react";
import { Users } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Badge } from "../ui/badge";
import { DeleteUserButton } from "./DeleteUserButton";

export default function MetricsProfiles() {
  const I = useQuery(api.functions.auth.getCurrentUserQuery);
  const users = useQuery(api.functions.user.getAllUsers);

  const activeCount =
    users &&
    I &&
    users.filter((user) => user.isActive === true && user._id !== I._id).length;
  const blockedCount =
    users &&
    I &&
    users.filter((user) => user.isActive === false && user._id !== I._id)
      .length;

  const usersWithoutI =
    users && I && users.filter((user) => user._id !== I._id);

  return (
    <div className="container mx-auto px-4 py-8 md:px-6 md:py-12">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <div className="flex items-center gap-3">
            <Users className="h-8 w-8 text-foreground" />
            <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              User Management
            </h1>
          </div>
          <p className="mt-2 text-muted-foreground">
            Manage all registered users in the system
          </p>
        </div>

        <div className="mb-6 flex gap-4">
          <div className="rounded-lg border border-border bg-card px-4 py-3">
            <p className="text-sm text-muted-foreground">Total Users</p>
            <p className="text-2xl font-bold text-foreground">
              {users && users?.length - 1}
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card px-4 py-3">
            <p className="text-sm text-muted-foreground">Active</p>
            <p className="text-2xl font-bold text-foreground">{activeCount}</p>
          </div>
          <div className="rounded-lg border border-border bg-card px-4 py-3">
            <p className="text-sm text-muted-foreground">Blocked</p>
            <p className="text-2xl font-bold text-foreground">{blockedCount}</p>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-card">
          {users?.length === 0 ? (
            <div className="p-12 text-center">
              <Users className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
              <h3 className="text-lg font-medium text-foreground">
                No users found
              </h3>
              <p className="mt-1 text-muted-foreground">
                There are no registered users in the system
              </p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="text-muted-foreground">User</TableHead>
                  <TableHead className="text-muted-foreground">Email</TableHead>
                  <TableHead className="text-muted-foreground">
                    Plan/Status
                  </TableHead>
                  <TableHead className="text-muted-foreground">
                    Status
                  </TableHead>
                  <TableHead className="text-center text-muted-foreground">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {usersWithoutI &&
                  usersWithoutI.map((user) => (
                    <TableRow key={user._id}>
                      <TableCell className="font-medium text-foreground">
                        {user.name} {user.lastName}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {user.email}
                      </TableCell>

                      <TableCell>
                        {user.isPro ? (
                          <div className="flex flex-col gap-1">
                            <Badge className="w-fit bg-indigo-600 text-white">
                              PRO Lifetime
                            </Badge>
                            {user.subscription && (
                              <span className="text-[10px] text-muted-foreground font-mono">
                                ID:{" "}
                                {user.subscription.stripeSubscriptionId.slice(
                                  -8,
                                )}
                              </span>
                            )}
                          </div>
                        ) : (
                          <Badge
                            variant="outline"
                            className="text-muted-foreground"
                          >
                            Free Tier
                          </Badge>
                        )}
                      </TableCell>

                      <TableCell className="text-muted-foreground">
                        {user.role === "admin" ? "Admin" : "User"}
                      </TableCell>

                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <DeleteUserButton
                            userId={user._id}
                            clerkUserId={user.clerkUserId}
                            userName={`${user.name} ${user.lastName}`}
                          />
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          )}
        </div>
      </div>
    </div>
  );
}
