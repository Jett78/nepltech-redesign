"use client";
import React, { useState } from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

import Link from "next/link";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const PricingEdit = () => {
  const [questions, setQuestions] = useState<string[]>([]);

  const handleQuestionInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if ((e.key === "Enter" || e.key === ",") && e.currentTarget.value.trim()) {
      e.preventDefault();
      const newQues = e.currentTarget.value.trim();
      if (!questions.includes(newQues)) {
        setQuestions((prev) => [...prev, newQues]);
      }
      e.currentTarget.value = "";
    }
  };

  const removeQuestion = (quesToRemove: string) => {
    setQuestions((prevquestions) =>
      prevquestions.filter((ques) => ques !== quesToRemove)
    );
  };

  return (
    <div>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/dashboard">Dashboard</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />

          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/dashboard/pricing">Pricing</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage className="text-green-500">Add</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <form className="bg-white p-6 space-y-8 border  border-primarymain/20 rounded-md mt-10">
        <section className="grid md:grid-cols-2 md:gap-6 gap-4">
          <div className="space-y-3">
            <Label>Package Type</Label>
            <Select>
              <SelectTrigger className="w-full bg-white">
                <SelectValue placeholder="Package Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Web Development">Web Development</SelectItem>
                <SelectItem value="Digital Marketting">
                  Digital Marketting
                </SelectItem>
                <SelectItem value="SEO">SEO</SelectItem>
                <SelectItem value="Graphic Design">Graphic Design</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-3">
            <Label>Package Plan</Label>
            <Input name="title" placeholder="Business Plan" />
          </div>
          <div className="space-y-3">
            <Label>Package Price (Rs.)</Label>
            <Input name="title" placeholder="5000" />
          </div>
          <div className="space-y-3">
            <Label>Package Desc</Label>
            <Input name="title" placeholder="Best for small business" />
          </div>
        </section>

        <div className="space-y-3">
          <Label>Package Features</Label>
          <div className="flex flex-wrap gap-4 ">
            <Input
              type="text"
              onKeyDown={handleQuestionInput}
              placeholder="e.g., 5 Social Media Platforms"
            />

            {questions.map((ques, index) => (
              <span
                key={index}
                className="bg-blue-100 text-blue-700 px-2 py-1 rounded-md flex items-center gap-1"
              >
                {ques}
                <button
                  type="button"
                  onClick={() => removeQuestion(ques)}
                  className="text-sm text-red-500 hover:text-red-700"
                >
                  &times;
                </button>
              </span>
            ))}
          </div>
        </div>

        <Button>Submit</Button>
      </form>
    </div>
  );
};

export default PricingEdit;
