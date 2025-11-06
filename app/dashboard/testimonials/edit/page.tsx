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

const TestimonialsEdit = () => {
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
              <Link href="/dashboard/testimonials">Testimonial</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage className="text-green-500">Edit</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <form className="bg-white p-6 space-y-8  rounded-md mt-10">
        <section className="grid grid-cols-2 md:gap-8 gap-4">
          <div className="space-y-3">
            <Label>Full Name</Label>
            <Input name="title" placeholder="John Doe" />
          </div>
          <div className="space-y-3">
            <Label>Designation</Label>
            <Input name="title" placeholder="Sales Manager" />
          </div>
        </section>

        <div className="space-y-3">
          <Label>Message</Label>
          <textarea
            rows={12}
            name="title"
            placeholder="The Company did their Best"
            className="outline-none text-sm focus-visible:ring-blue-300 focus-visible:ring-[1px] border rounded-md w-full p-2"
          />
        </div>

        <div className="space-y-3">
          <Label>Profile Cover</Label>
          <Input type="file" />
        </div>

        <Button>Update</Button>
      </form>
    </div>
  );
};

export default TestimonialsEdit;
