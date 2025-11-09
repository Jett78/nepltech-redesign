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
import ReactQuillEditor from "@/lib/react-quill";

const CareersEdit = () => {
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
              <Link href="/dashboard/careers">Careers</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage className="text-green-500">Edit</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <form className="bg-white p-6 space-y-8 border  border-primarymain/20 rounded-md mt-10">
        <section className="grid md:grid-cols-2 md:gap-8 gap-4">
          <div className="space-y-3">
            <Label>Job Title</Label>
            <Input name="title" placeholder="Graphics Designer" />
          </div>
          <div className="space-y-3">
            <Label>No. of Positions</Label>
            <Input name="title" placeholder="8" />
          </div>
        </section>

        <div className="space-y-3">
          <Label>Job Description</Label>
          {/* <ReactQuillEditor name="description" className="h-[20em] mb-20" /> */}
        </div>
        <div className="space-y-3">
          <Label>Job Requirements</Label>
          {/* <ReactQuillEditor name="description" className="h-[20em] mb-20" /> */}
        </div>

        <div className="space-y-3">
          <Label>Questions</Label>
          <div className="flex flex-wrap gap-4 ">
            <Input
              type="text"
              onKeyDown={handleQuestionInput}
              placeholder="How many years of experience do you have?"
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

        <Button>Update</Button>
      </form>
    </div>
  );
};

export default CareersEdit;
