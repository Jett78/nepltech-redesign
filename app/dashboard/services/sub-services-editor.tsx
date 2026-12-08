"use client";
import React from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus, Trash2 } from "lucide-react";
import { SubService } from "@/types/service";

interface Props {
  value: SubService[];
  onChange: (next: SubService[]) => void;
}

/** Repeatable name + description rows for a service's sub-services. */
const SubServicesEditor = ({ value, onChange }: Props) => {
  const updateRow = (index: number, patch: Partial<SubService>) => {
    onChange(value.map((row, i) => (i === index ? { ...row, ...patch } : row)));
  };

  const removeRow = (index: number) => {
    onChange(value.filter((_, i) => i !== index));
  };

  const addRow = () => {
    onChange([...value, { name: "", description: "" }]);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Label>Sub Services</Label>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={addRow}
          className="gap-1.5"
        >
          <Plus className="h-4 w-4" /> Add Sub Service
        </Button>
      </div>

      {value.length === 0 && (
        <p className="rounded-md border border-dashed border-zinc-300 px-4 py-5 text-center text-sm text-zinc-500">
          No sub services yet. Add the services that come under this one —
          for example, under Web Development: Business Website, E-commerce,
          Web Applications.
        </p>
      )}

      {value.map((row, index) => (
        <div
          key={index}
          className="space-y-3 rounded-md border border-zinc-200 bg-zinc-50/60 p-4"
        >
          <div className="flex items-center gap-3">
            <span className="grid h-7 w-7 flex-none place-items-center rounded-full bg-secondarymain/10 text-xs font-bold text-secondarymain">
              {index + 1}
            </span>
            <Input
              value={row.name}
              onChange={(e) => updateRow(index, { name: e.target.value })}
              placeholder="Sub service name — e.g. E-commerce Development"
              className="bg-white"
            />
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => removeRow(index)}
              aria-label="Remove sub service"
              className="flex-none text-red-500 hover:bg-red-50 hover:text-red-600"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
          <textarea
            value={row.description ?? ""}
            onChange={(e) => updateRow(index, { description: e.target.value })}
            placeholder="Short description of this sub service"
            rows={2}
            className="flex w-full rounded-md border border-input bg-white px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          />
        </div>
      ))}
    </div>
  );
};

export default SubServicesEditor;
