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

const BlogsUpdate = () => {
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
            <BreadcrumbPage className="text-green-500">Edit</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <form className="bg-white p-6 space-y-8 border  border-primarymain/20 rounded-md mt-10">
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

        <Button>Update</Button>
      </form>
    </div>
  );
};

export default BlogsUpdate;
