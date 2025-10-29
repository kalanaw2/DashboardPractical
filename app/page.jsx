"use client";
import { useEffect, useState } from "react";
import { dashboardsApi } from "@/lib/api";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableHeader,
  TableHead,
  TableRow,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import CreateDashboardModal from "@/components/CreateDashboardModal";
import Link from "next/link";
import Swal from "sweetalert2";

export default function Home() {
  const [dashboards, setDashboards] = useState([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  // Fetch dashboards from backend
  async function fetchDashboards() {
    setLoading(true);
    try {
      const res = await dashboardsApi.list();
      setDashboards(res.data);
    } catch {
      toast.error("Failed to fetch dashboards");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchDashboards();
  }, []);

  // Delete dashboard
  async function handleDelete(id) {
    const confirm = await Swal.fire({
      title: "Delete Dashboard?",
      text: "This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      background: "#fff",
    });

    if (!confirm.isConfirmed) return;
    try {
      await dashboardsApi.remove(id);
      toast.success("Dashboard deleted");
      setDashboards(dashboards.filter((d) => d.id !== id));
    } catch {
      toast.error("Delete failed");
    }
  }

  return (
    <div className="mx-auto max-w-5xl p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">All Dashboards</h1>
        <CreateDashboardModal fetchDashboards={fetchDashboards} />
      </div>

      <div className="rounded-xl border shadow-sm overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/40">
              <TableHead className="w-1/12">#</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Widgets</TableHead>
              <TableHead className="text-right w-1/5">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="text-center py-6 text-muted-foreground"
                >
                  Loading dashboards...
                </TableCell>
              </TableRow>
            ) : dashboards.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="text-center py-6 text-muted-foreground"
                >
                  No dashboards found.
                </TableCell>
              </TableRow>
            ) : (
              dashboards.map((d, idx) => (
                <TableRow key={d.id}>
                  <TableCell>{d.id}</TableCell>
                  <TableCell className="font-medium">{d.name}</TableCell>
                  <TableCell>{d.widgets?.length || 0}</TableCell>
                  <TableCell className="text-right space-x-2">
                    <Link href={`/dashboard/${d.id}`}>
                      <Button size="sm" variant="secondary">
                        Edit
                      </Button>
                    </Link>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDelete(d.id)}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

    </div>
  );
}
