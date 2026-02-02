"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Save } from "lucide-react";
import PasswordChangeForm from "./PasswordChangeForm";
import MeetingGoogleSettings from "./MeetingGoogleSettings";

export default function Settings() {
  const [activeTab, setActiveTab] = useState("password");

  const handleSaveChanges = () => {
    if (activeTab === "password") {
      // Handle password form submission
      console.log("Save password changes");
    } else if (activeTab === "meeting") {
      // Handle meeting link form submission
      console.log("Save meeting link changes");
    }
  };

  return (
    <div className="container mx-auto py-6 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between lg:space-y-0 space-y-4">
        <div className="flex items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
            <p className="text-muted-foreground">
              Manage your account settings and preferences
            </p>
          </div>
        </div>
        <Button onClick={handleSaveChanges}>
          <Save className="mr-2 h-4 w-4" />
          Save Changes
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Account Settings</CardTitle>
          <CardDescription>
            Update your password and configure meeting preferences
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="password" value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="password">Change Password</TabsTrigger>
              <TabsTrigger value="meeting">Meeting Link Settings</TabsTrigger>
            </TabsList>
            
            <TabsContent value="password" className="space-y-4 pt-4">
              <PasswordChangeForm />
            </TabsContent>
            
            <TabsContent value="meeting" className="space-y-4 pt-4">
              <MeetingGoogleSettings />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}