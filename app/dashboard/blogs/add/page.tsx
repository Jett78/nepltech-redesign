"use client";
import React from "react";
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
import { useForm } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const BlogsAdd = () => {
  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm();

  const formSchema = z.object({
    title: z.string().min(10, "title is required"),
    image: z.string().min(1, "Image is required"),
    description: z.string().min(10, "description is required"),
  });

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      image: "",
      description: "",
    },
  });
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
              <Link href="/dashboard/blogs">Blogs</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage className="text-green-500">Add</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <form className="bg-white p-6 space-y-8  rounded-md mt-10">
        <section className="grid">
          <div className="space-y-3">
            <Label>Blog Title</Label>
            <Input name="title" placeholder="Top Tech Company in Nepal" />
          </div>
        </section>

        <div className="space-y-3">
          <Label>Blog Description</Label>
          <ReactQuillEditor name="description" className="h-[20em] mb-20" />
        </div>

        <div className="space-y-3">
          <Label>Blog Image Cover</Label>
          <Input type="file" />
        </div>

        <Button>Submit</Button>
      </form>
    </div>
  );
};

export default BlogsAdd;
