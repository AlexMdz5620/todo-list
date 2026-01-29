"use client";
// import { UserAvatar } from "@clerk/nextjs";
import { useMutation, useQuery } from "convex/react";
import { Avatar } from "../ui/avatar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { api } from "@/convex/_generated/api";
import { AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";
import { Label } from "@radix-ui/react-label";
import { useState } from "react";
import { Button } from "../ui/button";
import { Calendar, Mail, Save, User } from "lucide-react";
import { Input } from "../ui/input";
import { useUser } from "@clerk/nextjs";

export default function CardProfile() {
  const { user: clerkUser } = useUser();
  const [isEditing, setIsEditing] = useState(false);
  const user = useQuery(api.functions.auth.getCurrentUserQuery);
  const updateProfile = useMutation(api.functions.user.updateProfile);
  const defaultFormData = {
    name: "",
    lastName: "",
    email: "",
  };

  const currentUserData = user
    ? {
        name: user.name || "",
        lastName: user.lastName || "",
        email: user.email || "",
      }
    : defaultFormData;

  const [formData, setFormData] = useState(defaultFormData);

  // Actualizamos formData solo cuando user cambia Y no estamos editando
  if (user && !isEditing && formData.email === "") {
    // Esta asignación directa es segura porque no está en un useEffect
    setFormData(currentUserData);
  }

  const handleSave = async () => {
    if (!user) return;

    try {
      await updateProfile({
        name: formData.name,
        lastName: formData.lastName,
      });
      setIsEditing(false);
    } catch (error) {
      console.error("Error actualizando perfil:", error);
    }
  };

  const handleCancel = () => {
    if (user) {
      setFormData({
        name: user.name || "",
        lastName: user.lastName || "",
        email: user.email || "",
      });
    }
    setIsEditing(false);
  };

  const formatCreationTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const avatarUrl = clerkUser?.imageUrl || "/placeholder.svg";

  if (!user) return <div>Loading...</div>;

  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-4">
          {/* <UserAvatar /> */}
          <Avatar className="h-20 w-20">
            <AvatarImage
              src={avatarUrl}
              alt={`${user.name} ${user.lastName}`}
            />
            <AvatarFallback className="bg-secondary text-foreground text-xl font-medium">
              {user.name} {user.lastName}
            </AvatarFallback>
          </Avatar>
          <div>
            <CardTitle className="text-2xl text-foreground">
              {user.name} {user.lastName}
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              {user.email}
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label
              htmlFor="firstName"
              className="flex items-center gap-2 text-muted-foreground"
            >
              <User className="h-4 w-4" />
              First Name
            </Label>
            {isEditing ? (
              <Input
                id="firstName"
                value={formData?.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="bg-background text-foreground"
              />
            ) : (
              <p className="text-foreground py-2">{user.name}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="lastName"
              className="flex items-center gap-2 text-muted-foreground"
            >
              <User className="h-4 w-4" />
              Last Name
            </Label>
            {isEditing ? (
              <Input
                id="lastName"
                value={formData?.lastName}
                onChange={(e) =>
                  setFormData({ ...formData, lastName: e.target.value })
                }
                className="bg-background text-foreground"
              />
            ) : (
              <p className="text-foreground py-2">{user.lastName}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="email"
              className="flex items-center gap-2 text-muted-foreground"
            >
              <Mail className="h-4 w-4" />
              Email
            </Label>
            {isEditing ? (
              <Input
                id="email"
                type="email"
                value={formData.email}
                disabled // <-- IMPORTANTE: deshabilitado
                className="bg-muted text-foreground" // Estilo para indicar que es solo lectura
              />
            ) : (
              <p className="text-foreground py-2">{user.email}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-2 text-muted-foreground">
              <Calendar className="h-4 w-4" />
              Member Since
            </Label>
            <p className="text-foreground py-2">
              {formatCreationTime(user._creationTime)}
            </p>
          </div>
        </div>

        <div className="flex gap-3 pt-4 border-t border-border">
          {isEditing ? (
            <>
              <Button onClick={handleSave}>
                <Save className="mr-2 h-4 w-4" />
                Save Changes
              </Button>
              <Button
                variant="outline"
                onClick={handleCancel}
                className="bg-transparent"
              >
                Cancel
              </Button>
            </>
          ) : (
            <Button onClick={() => setIsEditing(true)}>Edit Profile</Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
