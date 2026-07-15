"use client";
import React, { useEffect, useRef, useState } from "react";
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
import { GripVertical, Pencil, X, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Feature } from "@/types/pricing";

interface FeatureItem extends Feature {
  tempId: string;
}

interface FeatureListProps {
  features: Feature[];
  onChange: (features: Feature[]) => void;
}

function generateTempId() {
  return `temp-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function SortableFeature({
  feature,
  onUpdate,
  onRemove,
}: {
  feature: FeatureItem;
  onUpdate: (tempId: string, title: string) => void;
  onRemove: (tempId: string) => void;
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(feature.title);
  const savedRef = useRef(false);

  useEffect(() => {
    setEditValue(feature.title);
  }, [feature.title]);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: feature.tempId });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const handleSave = () => {
    if (savedRef.current) return;
    savedRef.current = true;

    const trimmed = editValue.trim();
    if (trimmed && trimmed !== feature.title) {
      onUpdate(feature.tempId, trimmed);
    } else {
      setEditValue(feature.title);
    }
    setIsEditing(false);
  };

  const startEditing = () => {
    savedRef.current = false;
    setIsEditing(true);
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 py-2 group hover:border-blue-300 transition-colors"
    >
      <button
        type="button"
        className="cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600 touch-none"
        {...attributes}
        {...listeners}
      >
        <GripVertical className="h-4 w-4" />
      </button>

      {isEditing ? (
        <input
          type="text"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onBlur={handleSave}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleSave();
            }
            if (e.key === "Escape") {
              setEditValue(feature.title);
              setIsEditing(false);
            }
          }}
          autoFocus
          className="flex-1 text-sm border border-blue-400 rounded px-2 py-1 outline-none focus:ring-1 focus:ring-blue-400"
        />
      ) : (
        <span
          className="flex-1 text-sm cursor-text hover:bg-gray-50 rounded px-1 py-0.5"
          onClick={startEditing}
        >
          {feature.title}
        </span>
      )}

      <button
        type="button"
        onClick={startEditing}
        className="text-gray-400 hover:text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <Pencil className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        onClick={() => onRemove(feature.tempId)}
        className="text-gray-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

export default function FeatureList({ features, onChange }: FeatureListProps) {
  const [newFeature, setNewFeature] = useState("");
  const [featureItems, setFeatureItems] = useState<FeatureItem[]>([]);

  useEffect(() => {
    setFeatureItems((prev) => {
      return features.map((f) => {
        const existing = prev.find((p) => p.id && p.id === f.id) || prev.find((p) => p.title === f.title && !p.id && !f.id);
        if (existing) {
          return { ...f, tempId: existing.tempId };
        }
        return { ...f, tempId: f.id || generateTempId() };
      });
    });
  }, [features]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = featureItems.findIndex((f) => f.tempId === active.id);
    const newIndex = featureItems.findIndex((f) => f.tempId === over.id);

    const reordered = arrayMove(featureItems, oldIndex, newIndex);
    setFeatureItems(reordered);
    onChange(reordered.map((f) => ({ id: f.id, title: f.title })));
  };

  const handleAdd = () => {
    const trimmed = newFeature.trim();
    if (!trimmed) return;
    if (featureItems.some((f) => f.title === trimmed)) return;

    const newItem: FeatureItem = { title: trimmed, tempId: generateTempId() };
    const updated = [...featureItems, newItem];
    setFeatureItems(updated);
    onChange(updated.map((f) => ({ id: f.id, title: f.title })));
    setNewFeature("");
  };

  const handleRemove = (tempId: string) => {
    const updated = featureItems.filter((f) => f.tempId !== tempId);
    setFeatureItems(updated);
    onChange(updated.map((f) => ({ id: f.id, title: f.title })));
  };

  const handleUpdate = (tempId: string, title: string) => {
    const updated = featureItems.map((f) =>
      f.tempId === tempId ? { ...f, title } : f
    );
    setFeatureItems(updated);
    onChange(updated.map((f) => ({ id: f.id, title: f.title })));
  };

  return (
    <div className="space-y-2">
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={featureItems.map((f) => f.tempId)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-2">
            {featureItems.map((feature) => (
              <SortableFeature
                key={feature.tempId}
                feature={feature}
                onUpdate={handleUpdate}
                onRemove={handleRemove}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      <div className="flex gap-2 mt-3">
        <Input
          type="text"
          value={newFeature}
          onChange={(e) => setNewFeature(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleAdd();
            }
          }}
          placeholder="Add a feature..."
          className="flex-1"
        />
        <button
          type="button"
          onClick={handleAdd}
          className="flex items-center gap-1 px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="h-4 w-4" />
          Add
        </button>
      </div>
    </div>
  );
}
