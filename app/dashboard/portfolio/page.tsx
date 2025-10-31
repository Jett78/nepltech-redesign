"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const portfolios = [
  {
    id: 1,
    name: "La Cosmetics",
    image: "/logo/logo.png",
    isActive: true,
    createdAt: "Oct 12 2025",
  },
  {
    id: 2,
    name: "Mountain Trekkers",
    image: "/logo/logo.png",
    isActive: false,
    createdAt: "Sep 20 2025",
  },
];

const PortfolioPage = () => {
  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-lg font-semibold text-secondarymain">Portfolio</h2>
        <Link href="/dashboard/portfolio/add">
          <Button className="flex items-center gap-2">
            <Icon icon="gridicons:add" width="20" height="20" />
            Add Portfolio
          </Button>
        </Link>
      </div>

      {/* Portfolio Grid */}
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {portfolios.map((item) => (
          <div
            key={item.id}
            className="hover:shadow-md transition-all duration-200 border p-4 bg-white shadow-sm border-gray-100 rounded-md"
          >
            <div className="flex  gap-4">
              <Image
                src={item.image}
                alt={item.name}
                width={400}
                height={250}
                className="w-16 h-16 object-contain "
              />

              <div className="space-y-3 w-full">
                <h2 className="text-sm font-medium line-clamp-1">
                  {item.name}
                </h2>
                <div className="flex  items-center justify-between gap-2">
                  <Badge
                    className={`${
                      item.isActive ? "bg-green-500" : "bg-red-400"
                    } text-white `}
                  >
                    {item.isActive ? "Active" : "Inactive"}
                  </Badge>

                  {/* Actions */}
                  <div className="flex  items-center gap-1  ">
                    <Link href={`/dashboard/portfolio/edit`}>
                      <Icon
                        icon="lucide:edit"
                        width="20"
                        height="20"
                        className="text-blue-500 cursor-pointer"
                      />
                    </Link>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Icon
                          icon="ant-design:delete-outlined"
                          width="20"
                          height="20"
                          className="text-red-500 cursor-pointer"
                        />
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>
                            Are you absolutely sure?
                          </AlertDialogTitle>
                          <AlertDialogDescription>
                            This action cannot be undone. It will permanently
                            remove this package.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction>Continue</AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PortfolioPage;
