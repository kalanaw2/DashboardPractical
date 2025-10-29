"use client";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { toast } from "sonner";
import { Plus, Save } from "lucide-react";
import { GridStack } from "gridstack";
import "gridstack/dist/gridstack.min.css";

export default function DashboardGrid({ dashboard, onChangeLayout }) {
  const gridRef = useRef(null);
  const containerRef = useRef(null);

  const [open, setOpen] = useState(false);
  const [newWidget, setNewWidget] = useState({ title: "", type: "kpi" });
  const [widgets, setWidgets] = useState([]);

 
  useEffect(() => {
    if (!containerRef.current) return;

    if (gridRef.current) gridRef.current.destroy(false);

    const grid = GridStack.init(
      { float: false, margin: 8, cellHeight: 80, minRow: 1 },
      containerRef.current
    );
    gridRef.current = grid;

    // Combine widgets (existing + newly added)
    const allWidgets = [
      ...(dashboard.widgets || []),
      ...widgets.filter((nw) => !(dashboard.widgets || []).some((ow) => ow.id === nw.id)),
    ];

    grid.removeAll();
    allWidgets.forEach((w) => {
      const el = document.createElement("div");
      el.className = "grid-stack-item";
      el.setAttribute("gs-w", w.w || 3);
      el.setAttribute("gs-h", w.h || 2);
      el.setAttribute("gs-x", w.x || 0);
      el.setAttribute("gs-y", w.y || 0);
      el.setAttribute("gs-id", w.id);

      const content = document.createElement("div");
      content.className = "grid-stack-item-content";
      content.innerHTML = `
        <div class="rounded-2xl border bg-card text-card-foreground h-full w-full overflow-hidden">
          <div class="p-4 border-b flex items-center justify-between">
            <h3 class="text-sm font-semibold">${w.title || w.type}</h3>
          </div>
          <div class="p-4 text-sm text-muted-foreground">
            (${w.type}) Placeholder content
          </div>
        </div>
      `;
      el.appendChild(content);
      grid.makeWidget(el);
    });

    return () => grid.destroy(false);
  }, [dashboard, widgets]);

 
  function handleAddWidget() {
    if (!newWidget.title.trim()) {
      toast.error("Widget title is required!");
      return;
    }
    if (!newWidget.type.trim()) {
      toast.error("Widget type is required!");
      return;
    }

    const id = "w-" + Date.now();
    const widget = {
      id,
      title: newWidget.title.trim(),
      type: newWidget.type.trim(),
      x: 0,
      y: 0,
      w: 3,
      h: 2,
    };

    setWidgets((prev) => [...prev, widget]);
    toast.success(`Widget "${widget.title}" added!`);
    setOpen(false);
    setNewWidget({ title: "", type: "kpi" });
  }

  function handleSaveLayout() {
    const grid = gridRef.current;
    if (!grid) return;

    const layout = grid.engine.nodes.map((n) => {
      const id = n.el.getAttribute("gs-id");
      const allWidgets = [
        ...(dashboard.widgets || []),
        ...widgets.filter((nw) => !(dashboard.widgets || []).some((ow) => ow.id === nw.id)),
      ];
      const original = allWidgets.find((w) => w.id === id) || {};
      return {
        id,
        x: n.x,
        y: n.y,
        w: n.w,
        h: n.h,
        title: original.title || "",
        type: original.type || "",
      };
    });

    onChangeLayout?.(layout)
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Button onClick={() => setOpen(true)}>
          <Plus className="mr-2 h-4 w-4" /> Add Widget
        </Button>
        <Button onClick={handleSaveLayout}>
          <Save className="mr-2 h-4 w-4" /> Save
        </Button>
      </div>

      <div ref={containerRef} className="grid-stack min-h-[300px]" />

      {/* Modal for adding widget */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Widget</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <Label className="mb-2 block">Title</Label>
              <Input
                value={newWidget.title}
                onChange={(e) =>
                  setNewWidget({ ...newWidget, title: e.target.value })
                }
                placeholder="Enter widget title"
              />
            </div>
            <div>
              <Label className="mb-2 block">Type</Label>
              <Select
                value={newWidget.type}
                onValueChange={(value) =>
                  setNewWidget({ ...newWidget, type: value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="chart">Chart</SelectItem>
                  <SelectItem value="table">Table</SelectItem>
                  <SelectItem value="kpi">KPI</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <Button onClick={handleAddWidget}>Add Widget</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
