"use client";

import AccountStatistics from "@/components/profile/AccountStatistics";
import CardProfile from "@/components/profile/CardProfile";
import { TabsList, TabsTrigger } from "@/components/ui/tabs";
import { api } from "@/convex/_generated/api";
import { Tabs, TabsContent } from "@radix-ui/react-tabs";
import { useQuery } from "convex/react";
import MetricsProfiles from "./MetricsProfiles";
import { Loader2, User, Users } from "lucide-react";
import { DeleteUserButton } from "./DeleteUserButton";

export default function TabsProfile() {
  const user = useQuery(api.functions.auth.getCurrentUserQuery);
  // Estados de carga
  if (user === undefined) {
    return (
      <div className="container mx-auto px-4 py-8 md:px-6 md:py-12">
        <div className="mx-auto max-w-4xl text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto" />
          <p className="mt-2 text-muted-foreground">Loading profile...</p>
        </div>
      </div>
    );
  }

  // Si no hay usuario (aunque en página protegida esto no debería pasar)
  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8 md:px-6 md:py-12">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-muted-foreground">No user data available</p>
        </div>
      </div>
    );
  }

  return (
    <main className="container mx-auto px-4 py-8 md:px-6 md:py-12">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Profile
          </h1>
          <p className="mt-2 text-muted-foreground">
            Manage your personal information
          </p>
        </div>
        <Tabs defaultValue="profile">
          {user.role === "admin" && (
            <TabsList className="mb-6">
              <TabsTrigger value="profile">
                <User className="mr-2 h-4 w-4" />
                Personal Info
              </TabsTrigger>
              <TabsTrigger value="users">
                <Users className="mr-2 h-4 w-4" />
                User Management
              </TabsTrigger>
            </TabsList>
          )}
          <TabsContent value="profile">
            <CardProfile />
            <AccountStatistics />
            <div className="mt-10 border-t pt-6">
              <h3 className="text-lg font-medium text-red-600">Danger Zone</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Once you delete your account, there is no going back.
              </p>
              <DeleteUserButton
                userId={user._id}
                clerkUserId={user.clerkUserId}
                isSelf
                variant="destructive"
              />
            </div>
          </TabsContent>
          <TabsContent value="users">
            <MetricsProfiles />
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}
