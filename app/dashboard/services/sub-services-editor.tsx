"use client";
import React, { useEffect, useState } from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { GripVertical, Plus, Trash2 } from "lucide-react";
import { SubService } from "@/types/service";

interface Row extends SubService {
  tempId: string;
}

function generateTempId() {
  return `sub-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function SortableRow({
  row,
  index,
  onUpdate,
  onRemove,
}: {
  row: Row;
  index: number;
  onUpdate: (tempId: string, patch: Partial<SubService>) => void;
  onRemove: (tempId: string) => void;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: row.tempId });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="space-y-3 rounded-md border border-zinc-200 bg-zinc-50/60 p-4"
    >
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label="Drag to reorder"
          className="cursor-grab touch-none text-zinc-400 transition hover:text-zinc-600 active:cursor-grabbing"
          {...attributes}
          {...listeners}
        >
          <GripVertical className="h-5 w-5" />
        </button>
        <span className="grid h-7 w-7 flex-none place-items-center rounded-full bg-secondarymain/10 text-xs font-bold text-secondarymain">
          {index + 1}
        </span>
        <Input
          value={row.name}
          onChange={(e) => onUpdate(row.tempId, { name: e.target.value })}
          placeholder="Sub service name — e.g. E-commerce Development"
          className="bg-white"
        />
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={() => onRemove(row.tempId)}
          aria-label="Remove sub service"
          className="flex-none text-red-500 hover:bg-red-50 hover:text-red-600"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
      <textarea
        value={row.description ?? ""}
        onChange={(e) => onUpdate(row.tempId, { description: e.target.value })}
        placeholder="Short description of this sub service"
        rows={2}
        className="flex w-full rounded-md border border-input bg-white px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
      />
    </div>
  );
}

interface Props {
  value: SubService[];
  onChange: (next: SubService[]) => void;
}

/** Repeatable name + description rows for a service's sub-services,
 *  with drag-and-drop reordering (same pattern as course features). */
const SubServicesEditor = ({ value, onChange }: Props) => {
  const [rows, setRows] = useState<Row[]>([]);

  // Keep row identities stable across parent re-renders (e.g. the edit
  // page loading its data), matching existing rows by name where possible.
  useEffect(() => {
    setRows((prev) =>
      value.map((sub) => {
        const existing = prev.find(
          (p) => p.name === sub.name && p.description === sub.description
        );
        return { ...sub, tempId: existing?.tempId ?? generateTempId() };
      })
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const emit = (next: Row[]) => {
    setRows(next);
    onChange(
      next.map((row) => ({ name: row.name, description: row.description }))
    );
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = rows.findIndex((r) => r.tempId === active.id);
    const newIndex = rows.findIndex((r) => r.tempId === over.id);
    if (oldIndex === -1 || newIndex === -1) return;
    emit(arrayMove(rows, oldIndex, newIndex));
  };

  const updateRow = (tempId: string, patch: Partial<SubService>) => {
    emit(rows.map((r) => (r.tempId === tempId ? { ...r, ...patch } : r)));
  };

  const removeRow = (tempId: string) => {
    emit(rows.filter((r) => r.tempId !== tempId));
  };

  const addRow = () => {
    emit([...rows, { name: "", description: "", tempId: generateTempId() }]);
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

      {rows.length === 0 && (
        <p className="rounded-md border border-dashed border-zinc-300 px-4 py-5 text-center text-sm text-zinc-500">
          No sub services yet. Add the services that come under this one —
          for example, under Web Development: Business Website, E-commerce,
          Web Applications.
        </p>
      )}

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={rows.map((r) => r.tempId)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-4">
            {rows.map((row, index) => (
              <SortableRow
                key={row.tempId}
                row={row}
                index={index}
                onUpdate={updateRow}
                onRemove={removeRow}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      {rows.length > 1 && (
        <p className="text-xs text-zinc-400">
          Tip: drag the handle on the left of a sub service to change its
          order.
        </p>
      )}
    </div>
  );
};

export default SubServicesEditor;
