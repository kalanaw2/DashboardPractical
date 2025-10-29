"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogContent,
  DialogDescription,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { toast } from "sonner"; // ✅ or your preferred toast library
import { dashboardsApi } from "@/lib/api"; // ✅ adjust the import based on your project

export default function CreateDashboardModal({ fetchDashboards }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");


  const submit = async () => {
    if (!name.trim()) {
      toast.error("Please enter a dashboard name");
      return;
    }

    try {
      await dashboardsApi.create({ name: name.trim() });
      toast.success("Dashboard created successfully");
      fetchDashboards?.(); 
      setName("");
      setOpen(false); 
    } catch (error) {
      console.error(error);
      toast.error("Failed to create dashboard");
    }
  };

  return (
    <div>
      <Button onClick={() => setOpen(true)}>+ Create Dashboard</Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Create New Dashboard</DialogTitle>
            <DialogDescription>
              Give your dashboard a name to get started.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-2 py-4">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Marketing KPIs"
            />
          </div>

          <DialogFooter>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={submit}>Create</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
