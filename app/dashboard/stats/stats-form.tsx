"use client";
import React, { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { AboutPageContent } from "@/types/about-page";
import { BarChart3, Plus, Trash2 } from "lucide-react";
import {
  ContentPageHeader,
  SaveRow,
  SectionHeader,
  useContentSave,
} from "../about/form-shared";

const StatsContentForm = ({
  initialContent,
}: {
  initialContent: AboutPageContent;
}) => {
  const { loading, save } = useContentSave("Count stats saved successfully");
  const [stats, setStats] = useState(initialContent.stats);

  const updateStat = (index: number, field: string, value: string) =>
    setStats((prev) =>
      prev.map((stat, i) =>
        i === index
          ? { ...stat, [field]: field === "num" ? Number(value) || 0 : value }
          : stat
      )
    );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await save({ stats: stats.filter((stat) => stat.text.trim()) });
  };

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-5xl pb-10">
      <ContentPageHeader
        path="stats"
        page="Count Stats"
        icon={<BarChart3 className="h-5 w-5" />}
        title="Count Stats"
        subtitle="The animated numbers band on the homepage and About page."
      />

      <section className="space-y-5 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
        <SectionHeader
          icon={<BarChart3 className="h-5 w-5" />}
          title="Count Stats"
          hint="Number counts up, suffix and label show beside it"
        />
        <div className="space-y-3">
          {stats.map((stat, index) => (
            <div key={index} className="flex items-end gap-3">
              <div className="w-28 space-y-2">
                <Label>Number</Label>
                <Input
                  type="number"
                  value={stat.num}
                  onChange={(e) => updateStat(index, "num", e.target.value)}
                />
              </div>
              <div className="w-20 space-y-2">
                <Label>Suffix</Label>
                <Input
                  value={stat.suffix}
                  onChange={(e) => updateStat(index, "suffix", e.target.value)}
                  placeholder="+"
                />
              </div>
              <div className="flex-1 space-y-2">
                <Label>Label</Label>
                <Input
                  value={stat.text}
                  onChange={(e) => updateStat(index, "text", e.target.value)}
                  placeholder="Satisfied Clients"
                />
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="text-red-500 hover:text-red-600"
                onClick={() =>
                  setStats((prev) => prev.filter((_, i) => i !== index))
                }
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
        <Button
          type="button"
          variant="outline"
          onClick={() =>
            setStats((prev) => [...prev, { num: 0, suffix: "+", text: "" }])
          }
        >
          <Plus className="mr-2 h-4 w-4" /> Add Stat
        </Button>
      </section>

      <SaveRow loading={loading} label="Save Count Stats" />
    </form>
  );
};

export default StatsContentForm;
