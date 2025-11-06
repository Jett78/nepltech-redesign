import React, { useState } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import BreadCrumbs from "@/app/components/ui/bread-crumb";
import { useRouter } from "next/navigation";

const PortfolioAdd = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    imageUrl: "",
    description: "",
    projectLink: "",
  });
  const [errors, setErrors] = useState({
    title: "",
    imageUrl: "",
    description: "",
    projectLink: "",
  });
  return (
    <div>
      <BreadCrumbs path="portfolio" page="Add" />

      <form className="bg-white p-6 space-y-8 border  border-primarymain/20 rounded-md mt-10">
        <section className="grid md:grid-cols-3 md:gap-8 gap-4">
          <div className="space-y-3">
            <Label>Project Name</Label>
            <Input name="title" placeholder="Nepal Tech Innovation" />
          </div>

          <div className="space-y-3">
            <Label>Project Type</Label>
            <Select>
              <SelectTrigger className="w-full bg-white">
                <SelectValue placeholder="Project Type" />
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
            <Label>Project Link (Optional)</Label>
            <Input name="title" placeholder="https://nepaltech.netlify.app" />
          </div>
        </section>

        <div className="space-y-3">
          <Label>Cover Image</Label>
          <Input type="file" />
        </div>

        <Button>Submit</Button>
      </form>
    </div>
  );
};

export default PortfolioAdd;
